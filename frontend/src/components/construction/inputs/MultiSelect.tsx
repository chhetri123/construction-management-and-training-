import { useState, useRef, useEffect } from "react";
import { Check, ChevronDown, X } from "lucide-react";
import { ErrorMessage } from "formik";

interface Option {
  value: string;
  label: string;
}

interface MultiSelectProps {
  options: Option[];
  value: string[];
  onChange: (value: string[]) => void;
  error?: string;
  touched?: boolean;
  placeholder?: string;
}

export const MultiSelect = ({
  options,
  value,
  onChange,
  error,
  touched,
  placeholder = "Select options",
}: MultiSelectProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleOptionClick = (optionValue: string) => {
    if (value.includes(optionValue)) {
      onChange(value.filter((v) => v !== optionValue));
    } else {
      onChange([...value, optionValue]);
    }
  };

  const removeOption = (optionValue: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(value.filter((v) => v !== optionValue));
  };

  const selectedLabels = value.map(
    (v) => options.find((opt) => opt.value === v)?.label || v
  );

  return (
    <div className="relative" ref={dropdownRef}>
      <div
        className={`w-full px-4 py-3 rounded-full border ${
          error && touched ? "border-[#FF7678]" : "border-[#BCBCBC]"
        } cursor-pointer min-h-[50px] flex items-center gap-2 flex-wrap`}
        onClick={() => setIsOpen(!isOpen)}
      >
        {value.length > 0 ? (
          selectedLabels.map((label) => (
            <span
              key={label}
              className="bg-[#F88F21] text-white px-3 py-1 rounded-full text-sm flex items-center gap-1"
            >
              {label}
              <X
                className="w-4 h-4 cursor-pointer"
                onClick={(e) =>
                  removeOption(
                    options.find((opt) => opt.label === label)?.value || "",
                    e
                  )
                }
              />
            </span>
          ))
        ) : (
          <span className="text-gray-500">{placeholder}</span>
        )}
        <ChevronDown
          className={`w-5 h-5 ml-auto transition-transform ${
            isOpen ? "transform rotate-180" : ""
          }`}
        />
      </div>

      {isOpen && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-auto">
          {options.map((option) => {
            const isSelected = value.includes(option.value);
            return (
              <div
                key={option.value}
                className={`px-4 py-2 cursor-pointer flex items-center gap-2 hover:bg-gray-50 ${
                  isSelected ? "text-[#F88F21]" : ""
                }`}
                onClick={() => handleOptionClick(option.value)}
              >
                <div
                  className={`w-4 h-4 border rounded flex items-center justify-center ${
                    isSelected ? "border-[#F88F21]" : "border-gray-300"
                  }`}
                >
                  {isSelected && <Check className="w-3 h-3 text-[#F88F21]" />}
                </div>
                {option.label}
              </div>
            );
          })}
        </div>
      )}

      {error && touched && (
        <div className="text-[#FF7678] text-sm mt-1">{error}</div>
      )}
    </div>
  );
};
