interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps?: number;
}

export function ProgressIndicator({
  currentStep,
  totalSteps = 5,
}: ProgressIndicatorProps) {
  return (
    <div
      className="flex w-full items-center gap-2"
      role="progressbar"
      aria-valuenow={currentStep}
      aria-valuemin={1}
      aria-valuemax={totalSteps}
      aria-label={`Question ${currentStep} of ${totalSteps}`}
    >
      {Array.from({ length: totalSteps }, (_, idx) => {
        const stepNumber = idx + 1;
        const isCompleted = stepNumber < currentStep;
        const isCurrent = stepNumber === currentStep;

        return (
          <div
            key={stepNumber}
            className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#17263B] ring-1 ring-[#34445A]/60"
          >
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                isCurrent
                  ? 'w-full bg-gradient-to-r from-[#D7BA83] to-[#F1D9A7]'
                  : isCompleted
                  ? 'w-full bg-[#D7BA83]/75'
                  : 'w-0 bg-transparent'
              }`}
            />
          </div>
        );
      })}
    </div>
  );
}
