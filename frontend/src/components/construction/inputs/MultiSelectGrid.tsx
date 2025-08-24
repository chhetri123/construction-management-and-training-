import { Check } from "lucide-react";

interface Option {
  value: string;
  label: string;
}

interface MultiSelectGridProps {
  options: Option[];
  value: string[];
  onChange: (value: string[]) => void;
  error?: string;
  touched?: boolean;
}

export const MultiSelectGrid = ({
  options,
  value,
  onChange,
  error,
  touched,
}: MultiSelectGridProps) => {
  const handleOptionClick = (optionValue: string) => {
    if (value.includes(optionValue)) {
      onChange(value.filter((v) => v !== optionValue));
    } else {
      onChange([...value, optionValue]);
    }
  };

  const firstRow = options.slice(0, 3);
  const secondRow = options.slice(3, 5);
  const thirdRow = options.slice(5);

  return (
    <div className="w-full">
      <div className="grid grid-cols-3 gap-4 mb-4">
        {firstRow.map((option) => {
          const isSelected = value.includes(option.value);
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => handleOptionClick(option.value)}
              className={`relative flex items-center justify-between px-6 py-4 rounded-full border transition-all duration-200 ${
                isSelected
                  ? "border-[#F88F21] bg-white text-[#F88F21]"
                  : "border-gray-300 bg-white hover:border-gray-400"
              }`}
            >
              <div className="flex items-center w-full">
                <div className="flex items-center gap-3 w-full">
                  <div
                    className={`w-5 h-5 border-1 rounded ${
                      isSelected ? "border-[#F88F21]" : "border-gray-300"
                    }`}
                  >
                    {isSelected && <Check className="w-4 h-4 text-[#F88F21]" />}
                  </div>
                  <div className="text-sm justify-center flex flex-1">
                    {option.label}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>
      <div className="grid grid-cols-2 gap-4 mb-4 justify-end items-end w-fit mx-auto">
        {secondRow
          .map((option, index) => {
            const isSelected = value.includes(option.value);
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => handleOptionClick(option.value)}
                className={`relative flex items-end justify-end px-6 py-4 rounded-full border transition-all duration-200 ${
                  isSelected
                    ? "border-[#F88F21] bg-white text-[#F88F21]"
                    : "border-gray-300 bg-white hover:border-gray-400"
                }`}
              >
                <div className="flex items-center w-full">
                  <div className="flex items-center gap-3 w-full">
                    <div
                      className={`w-5 h-5 border-1 rounded ${
                        isSelected ? "border-[#F88F21]" : "border-gray-300"
                      }`}
                    >
                      {isSelected && (
                        <Check className="w-4 h-4 text-[#F88F21]" />
                      )}
                    </div>
                    <div className="text-sm justify-center flex flex-1">
                      {option.label}
                    </div>
                  </div>
                </div>
              </button>
            );
          })
          .reverse()}
      </div>

      <div className="grid grid-cols-2 gap-4 justify-end items-end w-fit mx-auto">
        {thirdRow.map((option) => {
          const isSelected = value.includes(option.value);
          return (
            <button
              key={option.value}
              type="button"
              onClick={() => handleOptionClick(option.value)}
              className={`relative flex items-center px-6 py-4 rounded-full border transition-all duration-200 ${
                isSelected
                  ? "border-[#F88F21] bg-white text-[#F88F21]"
                  : "border-gray-300 bg-white hover:border-gray-400"
              }`}
            >
              <div className="flex items-center w-full">
                <div className="flex items-center gap-3 w-full">
                  <div
                    className={`w-5 h-5 border-1 rounded ${
                      isSelected ? "border-[#F88F21]" : "border-gray-300"
                    }`}
                  >
                    {isSelected && <Check className="w-4 h-4 text-[#F88F21]" />}
                  </div>
                  <div className="text-sm justify-center flex flex-1 items-center">
                    {option.label}
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {error && touched && (
        <div className="text-red-500 text-sm mt-2">{error}</div>
      )}
    </div>
  );
};
