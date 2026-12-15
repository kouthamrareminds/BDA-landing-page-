import { useEffect, useState } from 'react';
import { WelcomeScreen } from './components/WelcomeScreen';
import { RegistrationScreen } from './components/RegistrationScreen';
import { QuestionScreen } from './components/QuestionScreen';
import { ResultScreen } from './components/ResultScreen';
import { QUESTIONS, type OptionKey, type QuestionNumber } from './data/questions';
import { LEADERSHIP_ORDER, LEADERSHIP_PROFILES, type LeadershipKey } from './data/leadershipTypes';
import {
  calculateLeadershipScores,
  type AnswersMap,
  type CompleteAnswersMap,
  type ScoresMap,
} from './utils/scoring';
import type { ParticipantInfo } from './utils/validation';
import { createSubmissionPayload, submitAssessment } from './services/submission';

type Screen = 'welcome' | 'register' | 'questions' | 'result';

interface CompletedDisplayState {
  participantName: string;
  scores: ScoresMap;
  topKeys: LeadershipKey[];
}

interface SessionDraft {
  screen: Exclude<Screen, 'result'>;
  submissionId: string;
  participant: ParticipantInfo;
  answers: AnswersMap;
  questionIndex: number;
}

const DRAFT_STORAGE_KEY = 'antardristi_draft_v1';
const RESULT_STORAGE_KEY = 'antardristi_result_v1';

const DEFAULT_PARTICIPANT: ParticipantInfo = {
  fullName: '',
  email: '',
  contactNumber: '+91 ',
  organisation: 'Bangalore Development Authority',
};

function generateUuid(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

function loadInitialState(): {
  screen: Screen;
  submissionId: string;
  participant: ParticipantInfo;
  answers: AnswersMap;
  questionIndex: number;
  completedResult: CompletedDisplayState | null;
} {
  try {
    const savedResultRaw = sessionStorage.getItem(RESULT_STORAGE_KEY);
    if (savedResultRaw) {
      const savedResult = JSON.parse(savedResultRaw) as CompletedDisplayState;
      if (savedResult?.participantName && savedResult?.scores && savedResult?.topKeys?.length) {
        return {
          screen: 'result',
          submissionId: generateUuid(),
          participant: DEFAULT_PARTICIPANT,
          answers: {},
          questionIndex: 0,
          completedResult: savedResult,
        };
      }
    }

    const draftRaw = sessionStorage.getItem(DRAFT_STORAGE_KEY);
    if (draftRaw) {
      const draft = JSON.parse(draftRaw) as SessionDraft;
      if (draft?.submissionId && draft?.participant) {
        return {
          screen: draft.screen || 'welcome',
          submissionId: draft.submissionId,
          participant: draft.participant,
          answers: draft.answers || {},
          questionIndex:
            typeof draft.questionIndex === 'number' &&
            draft.questionIndex >= 0 &&
            draft.questionIndex < QUESTIONS.length
              ? draft.questionIndex
              : 0,
          completedResult: null,
        };
      }
    }
  } catch {
    // Ignore storage read errors
  }

  return {
    screen: 'welcome',
    submissionId: generateUuid(),
    participant: DEFAULT_PARTICIPANT,
    answers: {},
    questionIndex: 0,
    completedResult: null,
  };
}

export function App() {
  const [initial] = useState(loadInitialState);
  const [screen, setScreen] = useState<Screen>(initial.screen);
  const [submissionId] = useState<string>(initial.submissionId);
  const [participant, setParticipant] = useState<ParticipantInfo>(initial.participant);
  const [answers, setAnswers] = useState<AnswersMap>(initial.answers);
  const [questionIndex, setQuestionIndex] = useState<number>(initial.questionIndex);
  const [completedResult, setCompletedResult] = useState<CompletedDisplayState | null>(
    initial.completedResult
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Persist in-progress draft in sessionStorage (cleared upon confirmed completion)
  useEffect(() => {
    if (screen === 'result') return;
    try {
      const draft: SessionDraft = {
        screen,
        submissionId,
        participant,
        answers,
        questionIndex,
      };
      sessionStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(draft));
    } catch {
      // Ignore storage quota errors
    }
  }, [screen, submissionId, participant, answers, questionIndex]);

  const handleStart = () => {
    setScreen('register');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRegistrationSubmit = (normalised: ParticipantInfo) => {
    setParticipant(normalised);
    setScreen('questions');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectAnswer = (questionId: QuestionNumber, option: OptionKey) => {
    setSubmitError(null);
    setAnswers((prev) => ({ ...prev, [questionId]: option }));
  };

  const handleQuestionBack = () => {
    setSubmitError(null);
    if (questionIndex === 0) {
      setScreen('register');
    } else {
      setQuestionIndex((prev) => Math.max(0, prev - 1));
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleQuestionNext = () => {
    setSubmitError(null);
    setQuestionIndex((prev) => Math.min(QUESTIONS.length - 1, prev + 1));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleFinalSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError(null);

    try {
      const completeAnswers = answers as CompleteAnswersMap;
      const localResult = calculateLeadershipScores(completeAnswers);
      const payload = createSubmissionPayload(submissionId, participant, completeAnswers);
      const response = await submitAssessment(payload);

      // Treat backend-calculated scores as authoritative when returned
      const finalScores = response.scores ?? localResult.scores;
      const maxScore = Math.max(...LEADERSHIP_ORDER.map((k) => finalScores[k]));
      const finalTopKeys =
        response.results && response.results.length > 0
          ? LEADERSHIP_ORDER.filter((k) =>
              response.results!.includes(LEADERSHIP_PROFILES[k].name)
            )
          : LEADERSHIP_ORDER.filter((k) => finalScores[k] === maxScore);

      const displayResult: CompletedDisplayState = {
        participantName: participant.fullName,
        scores: finalScores,
        topKeys: finalTopKeys.length > 0 ? finalTopKeys : localResult.topKeys,
      };

      // Clear temporary participant PII draft; keep only display result for refresh safety
      try {
        sessionStorage.removeItem(DRAFT_STORAGE_KEY);
        sessionStorage.setItem(RESULT_STORAGE_KEY, JSON.stringify(displayResult));
      } catch {
        // Ignore storage errors
      }

      setCompletedResult(displayResult);
      setScreen('result');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch (err) {
      const message =
        err instanceof Error
          ? err.message
          : 'Unable to save your response. Please check your connection and retry.';
      setSubmitError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="bg-executive-grid relative min-h-[100dvh] w-full overflow-x-hidden">
      {screen === 'welcome' && <WelcomeScreen onStart={handleStart} />}

      {screen === 'register' && (
        <RegistrationScreen
          initialData={participant}
          onBack={() => {
            setScreen('welcome');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onSubmit={handleRegistrationSubmit}
        />
      )}

      {screen === 'questions' && (
        <QuestionScreen
          currentIndex={questionIndex}
          answers={answers}
          isSubmitting={isSubmitting}
          submitError={submitError}
          onSelectAnswer={handleSelectAnswer}
          onBack={handleQuestionBack}
          onNext={handleQuestionNext}
          onSubmit={handleFinalSubmit}
        />
      )}

      {screen === 'result' && completedResult && (
        <ResultScreen
          participantName={completedResult.participantName}
          scores={completedResult.scores}
          topKeys={completedResult.topKeys}
        />
      )}
    </div>
  );
}

export default App;
