import React from "react";

interface Step {
  id: number;
  title: string;
  description: string;
}

interface ProgressBarProps {
  progress: number;
  currentStep: number;
  steps: Step[];
}

const ProgressBar: React.FC<ProgressBarProps> = ({
  progress,
  currentStep,
  steps,
}) => {
  return (
    <div className="fixed bottom-8 left-1/2 transform -translate-x-1/2 w-4/5 max-w-3xl bg-white/90 dark:bg-gray-900/90 backdrop-blur-md rounded-2xl p-6 shadow-xl dark:shadow-blue-900/20 z-30">
      <div className="h-2 w-full bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mb-6">
        <div
          className="h-full bg-blue-600 dark:bg-blue-500 transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        ></div>
      </div>

      <div className="flex justify-between">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className={`flex flex-col items-center ${
              index <= currentStep ? "opacity-100" : "opacity-50"
            }`}
          >
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center mb-2 transition-colors ${
                index < currentStep
                  ? "bg-blue-600 dark:bg-blue-500 text-white"
                  : index === currentStep
                  ? "bg-blue-600 dark:bg-blue-500 text-white ring-4 ring-blue-200 dark:ring-blue-900"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400"
              }`}
            >
              {index < currentStep ? (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-4 w-4"
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              ) : (
                index + 1
              )}
            </div>
            <div className="text-xs font-medium text-center text-gray-700 dark:text-gray-300 hidden md:block">
              {step.title}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProgressBar;
