import {
  Box,
  Typography,
  IconButton,
  Paper,
  Divider,
  TextField,
} from "@mui/material";
import { FieldArray, useFormikContext } from "formik";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import Button from "@/components/ui/Button";
import TinyEditor from "@/components/ui/TinyEditor";
import InputField from "./InputField";

interface FAQItem {
  question: string;
  answer: string;
}

interface FAQFieldProps {
  name: string;
  label: string;
}

const FAQField = ({ name, label }: FAQFieldProps) => {
  const { values, setFieldValue, setFieldTouched } = useFormikContext<any>();
  const faqs = values[name] || [];

  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <Typography variant="h6">{label}</Typography>
      </Box>

      <FieldArray
        name={name}
        render={(arrayHelpers) => (
          <Box>
            {faqs.map((faq: FAQItem, index: number) => (
              <Paper
                key={index}
                elevation={0}
                sx={{
                  p: 3,
                  mb: 2,
                  backgroundColor: "background.paper",
                }}
              >
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    mb: 2,
                  }}
                >
                  <Typography variant="subtitle1">FAQ {index + 1}</Typography>
                  <IconButton
                    onClick={() => arrayHelpers.remove(index)}
                    color="error"
                    size="small"
                  >
                    <DeleteIcon />
                  </IconButton>
                </Box>
                <Divider sx={{ mb: 2 }} />

                <InputField
                  name={`${name}.${index}.question`}
                  label="Question"
                  value={faq.question || ""}
                  onChange={(e) =>
                    setFieldValue(`${name}.${index}.question`, e.target.value)
                  }
                  multiline
                  rows={2}
              
                />

                <TinyEditor
                  label="Answer"
                  value={faq.answer || ""}
                  onChange={(content: string) =>
                    setFieldValue(`${name}.${index}.answer`, content)
                  }
                  onBlur={() =>
                    setFieldTouched(`${name}.${index}.answer`, true)
                  }
                  placeholder="Enter the answer..."
                  height={200}
                />
              </Paper>
            ))}
            <Button
              startIcon={<AddIcon />}
              onClick={() =>
                arrayHelpers.push({
                  question: "",
                  answer: "",
                })
              }
              variant="outlined"
              fullWidth
            sx={{
                        color: "white",
                        borderColor: "#818181",
                        border: "1px solid #818181",
                        borderRadius: 0.4,
                        px: 2,
                        display: "flex",
                        alignItems: "center",
                        fontSize: "0.875rem",
                
                      }}
            >
              Add FAQ
            </Button>
          </Box>
        )}
      />
    </Box>
  );
};

export default FAQField;
