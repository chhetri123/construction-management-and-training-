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
import InputField from "./InputField";
import Button from "@/components/ui/Button";
import { useState } from "react";

interface SyllabusUnit {
  title: string;
  topics: string[];
}

interface SyllabusFieldProps {
  name: string;
  label: string;
}

const SyllabusField = ({ name, label }: SyllabusFieldProps) => {
  const { values, setFieldValue } = useFormikContext<any>();
  const syllabus = values[name] || [];
  const [newTopic, setNewTopic] = useState<{ [key: number]: string }>({});

  const handleAddTopic = (unitIndex: number) => {
    if (newTopic[unitIndex] && newTopic[unitIndex].trim() !== "") {
      const currentTopics = values[name][unitIndex].topics || [];
      setFieldValue(`${name}.${unitIndex}.topics`, [
        ...currentTopics,
        newTopic[unitIndex],
      ]);
      setNewTopic({ ...newTopic, [unitIndex]: "" });
    }
  };

  const handleDeleteTopic = (unitIndex: number, topicIndex: number) => {
    const currentTopics = [...values[name][unitIndex].topics];
    currentTopics.splice(topicIndex, 1);
    setFieldValue(`${name}.${unitIndex}.topics`, currentTopics);
  };

  const handleEditTopic = (
    unitIndex: number,
    topicIndex: number,
    value: string
  ) => {
    const currentTopics = [...values[name][unitIndex].topics];
    currentTopics[topicIndex] = value;
    setFieldValue(`${name}.${unitIndex}.topics`, currentTopics);
  };

  const handleKeyPress = (event: React.KeyboardEvent, unitIndex: number) => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleAddTopic(unitIndex);
    }
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <Typography variant="h6">{label}</Typography>
      </Box>

      <FieldArray
        name={name}
        render={(arrayHelpers) => (
          <Box>
            {syllabus.map((unit: SyllabusUnit, index: number) => (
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
                  <Typography variant="subtitle1">Unit {index + 1}</Typography>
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
                  name={`${name}.${index}.title`}
                  label="Title"
                  fullWidth
                  sx={{
                    mb: 2,
                    "& .MuiOutlinedInput-root": { borderRadius: "0px" },
                  }}
                />

                <Typography variant="body2" sx={{ mb: 1 }}>
                  Topics
                </Typography>

                {unit.topics &&
                  unit.topics.map((topic, topicIndex) => (
                    <Box key={topicIndex} sx={{ display: "flex", mb: 1 }}>
                      <TextField
                        fullWidth
                        value={topic}
                        onChange={(e) =>
                          handleEditTopic(index, topicIndex, e.target.value)
                        }
                        size="small"
                        sx={{
                          mr: 1,
                          borderRadius: "0px",
                          "& .MuiOutlinedInput-root": { borderRadius: "8px" },
                        }}
                      />
                      <IconButton
                        onClick={() => handleDeleteTopic(index, topicIndex)}
                        color="error"
                        size="small"
                      >
                        <DeleteIcon />
                      </IconButton>
                    </Box>
                  ))}

                <Box sx={{ display: "flex", mb: 2, mt: 2 }}>
                  <TextField
                    fullWidth
                    placeholder="Add a topic"
                    value={newTopic[index] || ""}
                    onChange={(e) =>
                      setNewTopic({ ...newTopic, [index]: e.target.value })
                    }
                    onKeyPress={(e) => handleKeyPress(e, index)}
                    size="small"
                    sx={{
                      mr: 1,
                      borderRadius: "0px",
                      "& .MuiOutlinedInput-root": { borderRadius: "8px" },
                    }}
                  />
                  <Button
                    onClick={() => handleAddTopic(index)}
                    variant="outlined"
                    sx={{ borderRadius: "0px" }}
                  >
                    Add
                  </Button>
                </Box>
              </Paper>
            ))}
            <Button
              startIcon={<AddIcon />}
              onClick={() =>
                arrayHelpers.push({
                  title: "",
                  topics: [],
                })
              }
              variant="outlined"
              fullWidth
              sx={{ mt: 2, borderRadius: "0px" }}
            >
              Add Unit
            </Button>
          </Box>
        )}
      />
    </Box>
  );
};

export default SyllabusField;
