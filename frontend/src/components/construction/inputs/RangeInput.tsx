import { useState, useEffect, useRef } from "react";

interface RangeInputProps {
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  error?: string;
  touched?: boolean;
}

const formatCurrency = (value: number) => {
  if (typeof value !== "number") return "$0";
  if (value >= 1000000) {
    return `$${(value / 1000000).toFixed(1)}m`;
  }
  if (value >= 1000) {
    return `$${(value / 1000).toFixed(0)}k`;
  }
  return `$${value}`;
};

const markers = [
  { value: 0, label: "0" },
  { value: 10000, label: "$10k" },
  { value: 50000, label: "$50k" },
  { value: 100000, label: "$100k" },
  { value: 500000, label: "$500k" },
  { value: 1000000, label: "$1m" },
];

export const RangeInput = ({
  value = 0,
  onChange,
  min = 0,
  max = 1000000,
  step = 1000,
  error,
  touched,
}: RangeInputProps) => {
  const rangeRef = useRef<HTMLDivElement>(null);
  const [currentValue, setCurrentValue] = useState(value);

  useEffect(() => {
    setCurrentValue(value);
  }, [value]);

  const calculateBubblePosition = (val: number): number => {
    if (typeof val !== "number") return 0;
    const range = max - min;
    const percentage = ((val - min) / range) * 100;
    return Math.max(0, Math.min(100, percentage));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseInt(e.target.value, 10);
    setCurrentValue(newValue);

    onChange(newValue);
  };

  const bubblePosition = calculateBubblePosition(currentValue);

  return (
    <div className="w-full">
      <div className="relative pt-10 pb-6">
        <div
          className="absolute top-0 transform -translate-x-1/2"
          style={{ left: `${bubblePosition}%` }}
        >
          <div className="relative">
            <div className="bg-[#F88F21] text-white px-4 py-2 rounded-xl text-sm font-medium shadow-lg">
              {formatCurrency(currentValue)}
            </div>
            <div
              className="w-3 h-3 bg-[#F88F21] rotate-45 absolute -bottom-1.5 left-1/2 transform -translate-x-1/2"
              style={{ boxShadow: "2px 2px 4px rgba(0,0,0,0.1)" }}
            ></div>
          </div>
        </div>

        <div ref={rangeRef} className="relative">
          <style jsx>{`
            input[type="range"] {
              -webkit-appearance: none;
              width: 100%;
              height: 8px;
              border-radius: 4px;
              background: #1a446c;
              outline: none;
              opacity: 0.7;
              -webkit-transition: 0.2s;
              transition: opacity 0.2s;
            }

            input[type="range"]::-webkit-slider-thumb {
              -webkit-appearance: none;
              appearance: none;
              width: 24px;
              height: 24px;
              border-radius: 50%;
              background: white;
              border: 2px solid #f88f21;
              cursor: pointer;
              box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            }

            input[type="range"]::-moz-range-thumb {
              width: 24px;
              height: 24px;
              border-radius: 50%;
              background: white;
              border: 2px solid #f88f21;
              cursor: pointer;
              box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
            }
          `}</style>
          <input
            type="range"
            min={min}
            max={max}
            step={step}
            value={currentValue}
            onChange={handleChange}
            className="w-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #1A446C 0%, #1A446C ${bubblePosition}%, #E5E7EB ${bubblePosition}%, #E5E7EB 100%)`,
            }}
          />

          <div className="flex justify-between mt-4">
            {markers.map((marker) => (
              <div
                key={marker.value}
                className="flex flex-col items-center relative"
                style={{
                  marginLeft: marker.value === 0 ? "-8px" : "0",
                  marginRight: marker.value === max ? "-8px" : "0",
                }}
              >
                <div className="w-px h-3 bg-gray-300"></div>
                <span className="text-xs text-gray-500 mt-1 whitespace-nowrap">
                  {marker.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {error && touched && (
        <div className="text-red-500 text-sm mt-1">{error}</div>
      )}
    </div>
  );
};
