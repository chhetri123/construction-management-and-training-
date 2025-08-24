import { useEffect, useMemo } from "react";
import { MuiTelInput } from "mui-tel-input";
import { styled } from "@mui/material/styles";

export interface PhoneNumberInputProps {
  phoneCodeValue: string;
  phoneNumberValue: string;
  onPhoneCodeChange: (code: string) => void;
  onPhoneNumberChange: (number: string) => void;
  phoneCodeError?: boolean;
  phoneNumberError?: boolean;
  disabled?: boolean;
}

// Custom styled MuiTelInput to match the existing design
const StyledMuiTelInput = styled(MuiTelInput)(({ theme, error }) => ({
  "& .MuiOutlinedInput-root": {
    height: "56px",
    fontSize: "16px",
    borderRadius: "8px",
    backgroundColor: "rgba(245, 245, 245, 0.8)",

    "& fieldset": {
      borderColor: error ? "#FF7678" : "#d1d5db",
      borderWidth: "1px",
    },

    "&:hover fieldset": {
      borderColor: error ? "#FF7678" : "#9ca3af",
    },

    "&.Mui-focused fieldset": {
      borderColor: error ? "#FF7678" : "#3b82f6",
      borderWidth: "2px",
    },

    "&.Mui-disabled": {
      opacity: 0.5,
      cursor: "not-allowed",
    },
  },

  "& .MuiOutlinedInput-input": {
    fontSize: "16px",
    color: "#1f2937",
    padding: "16px 14px",

    "&::placeholder": {
      color: "#6b7280",
      opacity: 1,
    },
  },

  // Style the country selector button
  "& .MuiTelInput-Flag": {
    fontSize: "18px",
    marginRight: "8px",
  },
}));

const PhoneNumberInput: React.FC<PhoneNumberInputProps> = ({
  phoneCodeValue,
  phoneNumberValue,
  onPhoneCodeChange,
  onPhoneNumberChange,
  phoneCodeError,
  phoneNumberError,
  disabled = false,
}) => {
  // Combine phone code and number for MuiTelInput
  const fullPhoneNumber = useMemo(() => {
    if (!phoneCodeValue && !phoneNumberValue) return "";
    return `${phoneCodeValue}${phoneNumberValue}`;
  }, [phoneCodeValue, phoneNumberValue]);

  // Set default to Hong Kong if no value is provided
  useEffect(() => {
    if (!phoneCodeValue) {
      onPhoneCodeChange("+852");
    }
  }, [phoneCodeValue, onPhoneCodeChange]);

  // Handle phone number change from MuiTelInput
  const handlePhoneChange = (value: string, info: any) => {
    if (info && info.countryCallingCode && info.nationalNumber) {
      const dialCode = `+${info.countryCallingCode}`;
      const nationalNumber = info.nationalNumber.replace(/\s+/g, ""); // Remove spaces

      onPhoneCodeChange(dialCode);
      onPhoneNumberChange(nationalNumber);
    } else if (!value) {
      // Handle empty value
      onPhoneCodeChange("+852"); // Default to Hong Kong
      onPhoneNumberChange("");
    }
  };

  const hasError = phoneCodeError || phoneNumberError;

  return (
    <div className="w-full">
      <StyledMuiTelInput
        value={fullPhoneNumber}
        onChange={handlePhoneChange}
        defaultCountry="HK"
        placeholder="Enter phone number"
        disabled={disabled}
        error={hasError}
        fullWidth
        variant="outlined"
        forceCallingCode
        focusOnSelectCountry
        langOfCountryName="en"
      />
    </div>
  );
};

export default PhoneNumberInput;
