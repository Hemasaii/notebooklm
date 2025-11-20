import React, { useState } from "react";

interface Step {
  name: string;
  status?: "complete" | "current" | "upcoming";
  content?: string;
}

interface Props {
  steps: Step[];
}

const RoadmapStrip: React.FC<Props> = ({ steps }) => {
  const [selectedStep, setSelectedStep] = useState<Step | null>(null);

  const getIcon = (status?: string) => {
    switch (status) {
      case "complete":
        return "✓";
      case "current":
        return "⏳";
      default:
        return "•";
    }
  };

  return (
    <div
  className="w-full overflow-x-auto py-6 px-4"
  style={{ minHeight: "100px", maxHeight: "160px" }}
>
      <div className="flex items-center gap-6 min-w-max">
        {steps.map((step, index) => (
          <div key={index} className="flex items-center">
            <div
              className="flex flex-col items-center cursor-pointer group"
              onClick={() => setSelectedStep(step)}
              title={step.content || ""}
            >
              <div
                className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold ${
                  step.status === "complete"
                    ? "bg-green-500 border-green-500 text-white"
                    : step.status === "current"
                    ? "bg-blue-500 border-blue-500 text-white"
                    : "bg-gray-300 border-gray-400 text-black"
                }`}
              >
                {getIcon(step.status)}
              </div>
<span className="mt-2 text-xs text-white text-center w-24 truncate group-hover:text-teal-300">                {step.name}
              </span>
            </div>
            {index < steps.length - 1 && (
              <div className="w-10 h-0.5 bg-gray-400 mx-2" />
            )}
          </div>
        ))}
      </div>

      {selectedStep?.content && (
        <div className="mt-6 bg-gray-800 p-4 rounded text-white text-sm">
          <h4 className="font-semibold mb-2">{selectedStep.name}</h4>
          <p className="whitespace-pre-wrap">{selectedStep.content}</p>
        </div>
      )}
    </div>
  );
};

export default RoadmapStrip;