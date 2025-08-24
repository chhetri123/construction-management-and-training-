"use client";

import { Box, Typography, IconButton, Chip, TextField } from "@mui/material";
import { FieldArray, useFormikContext } from "formik";
import AddIcon from "@mui/icons-material/Add";
import DeleteIcon from "@mui/icons-material/Delete";
import InputField from "./InputField";
import Button from "@/components/ui/Button";
import { useState } from "react";

interface BenefitsFieldProps {
  name: string;
  label: string;
}

const BenefitsField = ({ name, label }: BenefitsFieldProps) => {
  const { values, setFieldValue } = useFormikContext<any>();
  const [newBenefit, setNewBenefit] = useState("");
  const benefits = values[name] || [];

  const handleAddBenefit = (arrayHelpers: any) => {
    if (newBenefit && newBenefit.trim() !== "") {
      arrayHelpers.push(newBenefit);
      setNewBenefit("");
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
            <Box sx={{ mb: 2 }}>
              {benefits.map((benefit: string, index: number) => (
                <Chip
                  key={index}
                  label={benefit}
                  onDelete={() => arrayHelpers.remove(index)}
                  deleteIcon={<DeleteIcon />}
                  sx={{
                    mr: 1,
                    mb: 1,
                    backgroundColor: "background.paper",
                    "& .MuiChip-label": {
                      color: "text.primary",
                    },
                  }}
                />
              ))}
            </Box>

            <Box sx={{ display: "flex", alignItems: "flex-start" }}>
              <Box sx={{ flex: 1, mr: 1 }}>
                <InputField
                  name="newBenefit"
                  label="Add Benefit"
                  fullWidth
                  placeholder="e.g. Enhanced knowledge of algorithms"
                  value={newBenefit}
                  onChange={(e) => setNewBenefit(e.target.value)}
                  sx={{
                    ".MuiInputBase-root": {
                      borderRadius: 2,
                      backgroundColor: "background.paper",
                    },
                    ".MuiInputLabel-root": {
                      color: "text.secondary",
                    },
                  }}
                />
              </Box>

              <Button
                startIcon={<AddIcon />}
                onClick={() => handleAddBenefit(arrayHelpers)}
                variant="outlined"
                sx={{ mt: 1 }}
              >
                Add
              </Button>
            </Box>
          </Box>
        )}
      />
    </Box>
  );
};

export default BenefitsField;
