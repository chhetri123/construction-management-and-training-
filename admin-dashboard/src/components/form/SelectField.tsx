import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Box,
  SelectProps,
} from "@mui/material";
import { useField } from "formik";

interface Option {
  value: string | number;
  label: string;
}

interface SelectFieldProps extends Omit<SelectProps, "name"> {
  name: string;
  label: string;
  options: Option[];
  required?: boolean;
}

const SelectField = ({
  name,
  label,
  options,
  required = false,
  ...props
}: SelectFieldProps) => {
  const [field, meta] = useField(name);
  const isError = meta.touched && Boolean(meta.error);

  return (
    <Box sx={{ mb: 2 }}>
      <FormControl fullWidth error={isError}>
        <InputLabel
          id={`${name}-label`}
          required={required}
          sx={{
            "&.Mui-disabled": {
              color: "rgba(255, 255, 255, 0.5) !important",
            },
          }}
        >
          {label}
        </InputLabel>
        <Select
          labelId={`${name}-label`}
          id={name}
          label={label}
          value={field.value || ""}
          onChange={field.onChange}
          onBlur={field.onBlur}
          name={field.name}
          {...props}
          sx={{
            borderRadius: "10px",
            backgroundColor: "background.paper",
            ".MuiSelect-select": {
              color: field.value ? "text.primary" : "text.secondary",
            },
            "& .MuiSelect-icon": {
              color: "text.secondary",
            },

            // Enhanced disabled styling
            "&.Mui-disabled": {
              backgroundColor: "rgba(255, 255, 255, 0.05) !important",
              cursor: "not-allowed !important",
              opacity: 0.6,
              "& .MuiSelect-select": {
                color: "rgba(255, 255, 255, 0.3) !important",
                WebkitTextFillColor: "rgba(255, 255, 255, 0.3) !important",
              },
              "& .MuiSelect-icon": {
                color: "rgba(255, 255, 255, 0.3) !important",
              },
              "& .MuiOutlinedInput-notchedOutline": {
                borderColor: "rgba(255, 255, 255, 0.2) !important",
              },
            },

            ...props.sx,
          }}
        >
          {options.map((option) => (
            <MenuItem key={option.value} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
        {isError && <FormHelperText>{meta.error}</FormHelperText>}
      </FormControl>
    </Box>
  );
};

export default SelectField;
