import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface PhoneNumberInputProps {
  value: string;
  countryCode: string;
  onChange: (value: string) => void;
  onCountryCodeChange: (code: string) => void;
  error?: string;
  touched?: boolean;
  placeholder?: string;
}

const countryCodes = [
  { value: "+852", label: "+852", flag: "🇭🇰" },
  { value: "+86", label: "+86", flag: "🇨🇳" },
  { value: "+1", label: "+1", flag: "🇺🇸" },
  { value: "+91", label: "+91", flag: "🇮🇳" },
  { value: "+977", label: "+977", flag: "🇳🇵" },
];

export const PhoneNumberInput = ({
  value,
  countryCode,
  onChange,
  onCountryCodeChange,
  error,
  touched,
  placeholder = "Phone Number",
}: PhoneNumberInputProps) => {
  const [isCountryCodeOpen, setIsCountryCodeOpen] = useState(false);

  return (
    <div className="relative w-full">
      <div className="flex items-center border border-gray-300 rounded-full bg-white">
        <div className="relative w-20">
          <button
            type="button"
            className="flex items-center px-3 py-2"
            onClick={() => setIsCountryCodeOpen(!isCountryCodeOpen)}
          >
            <span className="mr-1">{countryCode}</span>
            <ChevronDown className="w-4 h-4" />
          </button>
          {isCountryCodeOpen && (
            <div className="absolute top-full left-0 mt-1 w-32 bg-white border border-gray-200 rounded-lg shadow-lg z-50">
              {countryCodes.map((code) => (
                <button
                  key={code.value}
                  type="button"
                  className="flex items-center w-full px-4 py-1 hover:bg-gray-50"
                  onClick={() => {
                    onCountryCodeChange(code.value);
                    setIsCountryCodeOpen(false);
                  }}
                >
                  <span className="mr-2 text-2xl">{code.flag}</span>
                  <span>{code.value}</span>
                </button>
              ))}
            </div>
          )}
        </div>
        <input
          type="number"
          name="phoneNumber"
          placeholder={placeholder}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="flex-1 pr-4 py-4  focus:outline-none"
        />
      </div>
      {error && touched && (
        <div className="text-red-500 text-sm mt-1">{error}</div>
      )}
    </div>
  );
};
