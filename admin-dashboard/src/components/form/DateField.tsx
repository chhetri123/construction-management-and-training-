import { TextField, TextFieldProps, FormHelperText, Box } from "@mui/material";
import { useField, useFormikContext } from "formik";

interface DateFieldProps extends Omit<TextFieldProps, "name"> {
  name: string;
  label: string;
}

const DateField = ({ name, label, ...props }: DateFieldProps) => {
  const [field, meta] = useField(name);
  const { setFieldValue } = useFormikContext();
  const isError = meta.touched && Boolean(meta.error);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFieldValue(name, event.target.value);
  };

  return (
    <Box sx={{ mb: 2 }}>
      <TextField
        fullWidth
        id={name}
        label={label}
        type="date"
        {...field}
        onChange={handleChange}
        InputLabelProps={{
          shrink: true,
        }}
        error={isError}
        sx={{
          ".MuiInputBase-root": {
            borderRadius: "10px",
            backgroundColor: "background.paper",
          },
          ".MuiInputLabel-root": {
            color: "text.secondary",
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

export default DateField;
