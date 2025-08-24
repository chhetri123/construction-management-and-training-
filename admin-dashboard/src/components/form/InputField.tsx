import { TextField, TextFieldProps, FormHelperText, Box } from "@mui/material";
import { useField } from "formik";

interface InputFieldProps extends Omit<TextFieldProps, "name"> {
  name: string;
  label: string;
}

const InputField = ({ name, label, ...props }: InputFieldProps) => {
  const [field, meta] = useField(name);
  const isError = meta.touched && Boolean(meta.error);

  return (
    <Box sx={{ mb: 2 }}>
      <TextField
        fullWidth
        id={name}
        label={label}
        value={field.value ?? ""}
        onChange={field.onChange}
        onBlur={field.onBlur}
        name={field.name}
        autoComplete="off"
        {...props}
        error={isError}
        sx={{
          ".MuiInputBase-root": {
            borderRadius: "10px",
            backgroundColor: "background.paper",
          },
          ".MuiInputLabel-root": {
            color: "text.secondary",
          },
          "& .MuiInputBase-input": {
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

          "& .MuiInputAdornment-root .MuiSvgIcon-root": {
            color: "text.secondary",
          },
          "& .MuiSvgIcon-root": {
            color: "text.secondary",
          },
          "&.Mui-disabled": {
            backgroundColor: "rgba(255, 255, 255, 0.05) !important",
            cursor: "not-allowed !important",
            opacity: 0.7,
            "& .MuiInputBase-input": {
              color: "rgba(255, 255, 255, 0.6) !important",
              WebkitTextFillColor: "rgba(255, 255, 255, 0.6) !important",
            },
            "& .MuiInputLabel-root": {
              color: "rgba(255, 255, 255, 0.5) !important",
            },
            "& .MuiInputLabel-root.Mui-focused": {
              color: "rgba(255, 255, 255, 0.5) !important",
            },
            "& .MuiOutlinedInput-notchedOutline": {
              borderColor: "rgba(255, 255, 255, 0.3) !important",
            },
            "& .MuiOutlinedInput-root:hover .MuiOutlinedInput-notchedOutline": {
              borderColor: "rgba(255, 255, 255, 0.3) !important",
            },
          },

          ...props.sx,
        }}
      />
      {isError && (
        <FormHelperText error sx={{ ml: 2 }}>
          {meta.error}
        </FormHelperText>
      )}
    </Box>
  );
};

export default InputField;
