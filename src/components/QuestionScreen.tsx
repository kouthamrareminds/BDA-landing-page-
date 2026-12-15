import { ArrowLeft, ArrowRight, Check, Loader2, RefreshCw, AlertCircle } from 'lucide-react';
import { QUESTIONS, type OptionKey, type QuestionNumber } from '../data/questions';
import type { AnswersMap } from '../utils/scoring';
import { ProgressIndicator } from './ProgressIndicator';

interface QuestionScreenProps {
  currentIndex: number;
  answers: AnswersMap;
  isSubmitting: boolean;
  submitError: string | null;
  onSelectAnswer: (questionId: QuestionNumber, option: OptionKey) => void;
  onBack: () => void;
  onNext: () => void;
  onSubmit: () => void;
}

export function QuestionScreen({
  currentIndex,
  answers,
  isSubmitting,
  submitError,
  onSelectAnswer,
  onBack,
  onNext,
  onSubmit,
}: QuestionScreenProps) {
  const question = QUESTIONS[currentIndex];
  const selectedOption = answers[question.id];
  const isLastQuestion = currentIndex === QUESTIONS.length - 1;
  const allAnswered = QUESTIONS.every((q) => Boolean(answers[q.id]));

  const handlePrimaryAction = () => {
    if (!selectedOption || isSubmitting) return;
    if (isLastQuestion) {
      if (allAnswered) {
        onSubmit();
      }
    } else {
      onNext();
    }
  };

  return (
    <section className="mx-auto flex min-h-[100dvh] w-full max-w-2xl flex-col justify-between px-5 py-7 sm:px-8 sm:py-10">
      <div>
        {/* Top Branding */}
        <div className="mb-5 flex justify-center">
          <img
            src="/logo/rareminds-logo.png"
            alt="Rareminds"
            className="h-10 w-auto object-contain sm:h-12"
          />
        </div>

        {/* Top Meta & Progress */}
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold tracking-[0.18em] text-[#D7BA83] uppercase">
            Question {question.id} of {QUESTIONS.length}
          </span>
          <span className="tracking-wider text-[#BCC8D8] uppercase">
            ANTARDRISTI
          </span>
        </div>

        <div className="mt-3">
          <ProgressIndicator currentStep={question.id} totalSteps={QUESTIONS.length} />
        </div>

        {/* Question Card */}
        <div key={question.id} className="animate-fade-slide-up mt-7 sm:mt-9">
          <h1 className="font-display text-2xl leading-snug font-semibold text-[#F8FAFC] sm:text-3xl">
            {question.scenario}
          </h1>
          <p className="mt-2.5 text-base leading-relaxed text-[#BCC8D8] sm:text-lg">
            {question.prompt}
          </p>

          {/* Answer Options */}
          <div
            className="mt-6 space-y-3"
            role="radiogroup"
            aria-label={`Question ${question.id}: ${question.scenario}`}
          >
            {question.options.map((option) => {
              const isSelected = selectedOption === option.key;
              return (
                <button
                  key={option.key}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={isSubmitting}
                  onClick={() => onSelectAnswer(question.id, option.key)}
                  className={`group flex min-h-[60px] w-full cursor-pointer items-start gap-3.5 rounded-xl border p-4 text-left transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1D9A7] disabled:cursor-not-allowed disabled:opacity-65 ${isSelected
                    ? 'border-[#D7BA83] bg-[#17263B] shadow-[0_0_0_1px_rgba(215,186,131,0.45),0_10px_24px_rgba(11,20,36,0.45)]'
                    : 'border-[#34445A] bg-[#17263B]/65 hover:border-[#D7BA83]/55 hover:bg-[#17263B]'
                    }`}
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg text-xs font-bold transition-colors ${isSelected
                      ? 'bg-[#D7BA83] text-[#0B1424]'
                      : 'border border-[#34445A] bg-[#101D30] text-[#D7BA83] group-hover:border-[#D7BA83]/60'
                      }`}
                  >
                    {isSelected ? <Check className="h-4 w-4 stroke-[2.5]" /> : option.key}
                  </span>
                  <span className="flex-1 text-sm leading-relaxed text-[#F8FAFC] sm:text-base">
                    {option.text}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Submission Loading State */}
        {isSubmitting && (
          <div
            className="mt-6 flex items-center justify-center gap-3 rounded-xl border border-[#D7BA83]/40 bg-[#17263B]/90 px-4 py-4 text-sm font-medium text-[#F1D9A7]"
            role="status"
            aria-live="polite"
          >
            <Loader2 className="h-5 w-5 animate-spin text-[#D7BA83]" aria-hidden="true" />
            <span>Preparing your leadership insight...</span>
          </div>
        )}

        {/* Network / Submission Error State */}
        {submitError && !isSubmitting && (
          <div
            className="mt-6 rounded-xl border border-rose-400/50 bg-rose-950/40 p-4 text-sm text-rose-100"
            role="alert"
          >
            <div className="flex items-start gap-2.5">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-rose-300" aria-hidden="true" />
              <div className="flex-1">
                <p className="font-semibold text-rose-200">Unable to save your response</p>
                <p className="mt-1 text-xs leading-relaxed text-rose-100/90">
                  {submitError}
                </p>
                <button
                  type="button"
                  onClick={onSubmit}
                  className="mt-3 inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-lg bg-[#D7BA83] px-4 py-2 text-xs font-semibold text-[#0B1424] transition-colors hover:bg-[#F1D9A7]"
                >
                  <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Retry Submission</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Navigation Controls */}
      <div className="mt-8 flex items-center justify-between gap-3 border-t border-[#34445A]/60 pt-5">
        <button
          type="button"
          onClick={onBack}
          disabled={isSubmitting}
          className="inline-flex min-h-[48px] cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#34445A] bg-[#101D30] px-4 py-3 text-sm font-medium text-[#BCC8D8] transition-colors hover:border-[#D7BA83]/50 hover:text-[#F8FAFC] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#D7BA83] disabled:cursor-not-allowed disabled:opacity-45"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back</span>
        </button>

        <button
          type="button"
          onClick={handlePrimaryAction}
          disabled={!selectedOption || isSubmitting || (isLastQuestion && !allAnswered)}
          className="inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D7BA83] to-[#F1D9A7] px-5 py-3 text-sm font-semibold text-[#0B1424] shadow-[0_8px_24px_rgba(215,186,131,0.2)] transition-all duration-200 hover:brightness-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F1D9A7] disabled:cursor-not-allowed disabled:opacity-40 disabled:shadow-none sm:flex-none sm:px-7 sm:text-base"
        >
          <span>
            {isLastQuestion ? 'Reveal My Leadership Style' : 'Next Question'}
          </span>
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
