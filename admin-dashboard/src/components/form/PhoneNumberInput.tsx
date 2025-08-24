import { useEffect, useMemo } from "react";
import { MuiTelInput } from "mui-tel-input";
import { styled } from "@mui/material/styles";
import { Box, FormHelperText } from "@mui/material";

interface PhoneNumberInputProps {
  phoneCodeValue: string;
  phoneNumberValue: string;
  onPhoneCodeChange: (code: string) => void;
  onPhoneNumberChange: (number: string) => void;
  phoneCodeError?: boolean;
  phoneNumberError?: boolean;
  label: string;
  fullWidth?: boolean;
}

// Custom styled MuiTelInput to match admin dashboard theme
const StyledMuiTelInput = styled(MuiTelInput)(({ theme, error }) => ({
  "& .MuiInputBase-root": {
    borderRadius: "10px",
    backgroundColor: theme.palette.background.paper,
    color: "#fff !important",

    "& fieldset": {
      borderColor: error ? theme.palette.error.main : theme.palette.divider,
      borderWidth: "1px",
    },

    "&:hover fieldset": {
      borderColor: error ? "red" : "primary.main",
    },

    "&.Mui-focused fieldset": {
      borderColor: error
        ? theme.palette.error.main
        : theme.palette.primary.main,
      borderWidth: "2px",
    },
  },

  "& .MuiInputBase-input": {
    color: "#fff !important",

    "&:-webkit-autofill": {
      WebkitBoxShadow: "0 0 0 100px #121B24 inset !important",
      WebkitTextFillColor: "#fff !important",
      caretColor: "#fff",
    },
    "&:-webkit-autofill:hover": {
      WebkitBoxShadow: "0 0 0 100px #121B24 inset !important",
    },
    "&:-webkit-autofill:focus": {
      WebkitBoxShadow: "0 0 0 100px #121B24 inset !important",
    },
    "&:-webkit-autofill:active": {
      WebkitBoxShadow: "0 0 0 100px #121B24 inset !important",
    },
  },

  // Target all typography elements and phone number text
  "& .MuiTypography-root": {
    color: "#fff !important",
  },

  // Target the phone number display text specifically
  "& .MuiTelInput-TextField .MuiInputBase-input": {
    color: "#fff !important",
  },

  // Target the country code and phone number portions
  "& input[type='tel']": {
    color: "#fff !important",
  },

  // Ensure all text in the input is white
  "& .MuiOutlinedInput-input": {
    color: "#fff !important",
  },

  "& .MuiInputLabel-root": {
    color: "#fff !important",
  },

  // Style the country selector button
  "& .MuiTelInput-Flag": {
    fontSize: "18px",
    marginRight: "8px",
  },

  "& .MuiInputAdornment-root .MuiSvgIcon-root": {
    color: "#fff !important",
  },
  "& .MuiSvgIcon-root": {
    color: "#fff !important",
  },

  // Additional production-safe selectors for phone number text
  "& *": {
    "&[data-testid*='phone']": {
      color: "#fff !important",
    },
  },

  // Comprehensive text color override for production
  "& .MuiInputBase-root *": {
    color: "#fff !important",
  },
}));

const PhoneNumberInput: React.FC<PhoneNumberInputProps> = ({
  phoneCodeValue,
  phoneNumberValue,
  onPhoneCodeChange,
  onPhoneNumberChange,
  phoneCodeError,
  phoneNumberError,
  label,
  fullWidth = false,
}) => {
  // Combine phone code and number for MuiTelInput
  const fullPhoneNumber = useMemo(() => {
    if (!phoneCodeValue && !phoneNumberValue) return "";
    return `${phoneCodeValue || "+852"}${phoneNumberValue || ""}`;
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
      onPhoneCodeChange("+852");
      onPhoneNumberChange("");
    }
  };

  const isError = !!(phoneCodeError || phoneNumberError);
  const errorMessage = phoneCodeError || phoneNumberError;

  return (
    <Box sx={{ mb: 2 }}>
      <StyledMuiTelInput
        value={fullPhoneNumber}
        onChange={handlePhoneChange}
        defaultCountry="HK"
        label={label}
        error={isError}
        fullWidth={fullWidth}
        variant="outlined"
        forceCallingCode
        focusOnSelectCountry
        langOfCountryName="en"
        sx={{
          // Additional production-safe text color override
          "& input": {
            color: "#fff !important",
            WebkitTextFillColor: "#fff !important",
          },
          "& .MuiInputBase-input": {
            color: "#fff !important",
            WebkitTextFillColor: "#fff !important",
          },
          // Override any production optimizations
          "& *": {
            color: "#fff !important",
          },
        }}
      />
      {isError && (
        <FormHelperText error sx={{ ml: 2 }}>
          {errorMessage}
        </FormHelperText>
      )}
    </Box>
  );
};

export default PhoneNumberInput;
