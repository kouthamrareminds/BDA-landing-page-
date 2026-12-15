import { LEADERSHIP_ORDER, LEADERSHIP_PROFILES, type LeadershipKey } from '../data/leadershipTypes';
import type { OptionKey, QuestionNumber } from '../data/questions';

export type AnswersMap = Partial<Record<QuestionNumber, OptionKey>>;
export type CompleteAnswersMap = Record<QuestionNumber, OptionKey>;
export type ScoresMap = Record<LeadershipKey, number>;

export interface ScoringResult {
  scores: ScoresMap;
  topKeys: LeadershipKey[];
  resultNames: string[];
  isTie: boolean;
}

export const SCORING_MAP: Record<QuestionNumber, Record<OptionKey, LeadershipKey>> = {
  1: {
    A: 'listener',
    B: 'clarifier',
    C: 'connector',
    D: 'mobiliser',
  },
  2: {
    A: 'mobiliser',
    B: 'listener',
    C: 'clarifier',
    D: 'connector',
  },
  3: {
    A: 'connector',
    B: 'mobiliser',
    C: 'clarifier',
    D: 'listener',
  },
  4: {
    A: 'clarifier',
    B: 'listener',
    C: 'mobiliser',
    D: 'connector',
  },
  5: {
    A: 'listener',
    B: 'connector',
    C: 'mobiliser',
    D: 'clarifier',
  },
};

export function calculateLeadershipScores(answers: AnswersMap): ScoringResult {
  const scores: ScoresMap = {
    listener: 0,
    clarifier: 0,
    connector: 0,
    mobiliser: 0,
  };

  const questionNumbers: QuestionNumber[] = [1, 2, 3, 4, 5];

  for (const q of questionNumbers) {
    const selected = answers[q];
    if (!selected) {
      throw new Error(`Missing answer for Question ${q}`);
    }
    const mappedIdentity = SCORING_MAP[q]?.[selected];
    if (!mappedIdentity) {
      throw new Error(`Invalid option "${selected}" for Question ${q}`);
    }
    scores[mappedIdentity] += 1;
  }

  const maxScore = Math.max(...LEADERSHIP_ORDER.map((key) => scores[key]));
  const topKeys = LEADERSHIP_ORDER.filter((key) => scores[key] === maxScore);
  const resultNames = topKeys.map((key) => LEADERSHIP_PROFILES[key].name);

  return {
    scores,
    topKeys,
    resultNames,
    isTie: topKeys.length > 1,
  };
}
