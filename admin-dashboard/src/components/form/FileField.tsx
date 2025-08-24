"use client";

import { Box, Button, Typography, FormHelperText } from "@mui/material";
import { useField, useFormikContext } from "formik";
import { useState, useEffect } from "react";
import { CloudUploadIcon } from "@/assets/icons";
import ClearIcon from "@mui/icons-material/Clear";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

interface FileFieldProps {
  name: string;
  label: string;
  accept?: string;
  initialPreview?: string;
}

const FileField: React.FC<FileFieldProps> = ({
  name,
  label,
  accept,
  initialPreview,
}) => {
  const [field, meta, helpers] = useField(name);
  const { setFieldValue } = useFormikContext();
  const [fileName, setFileName] = useState<string>("");
  const [preview, setPreview] = useState<string | null>(initialPreview || null);
  const isError = meta.touched && Boolean(meta.error);

  useEffect(() => {
    // Update preview when initialPreview changes
    if (initialPreview) {
      setPreview(initialPreview);
      setFileName(initialPreview.split("/").pop() || "");
    }
  }, [initialPreview]);

  useEffect(() => {
    // Clean up preview URL when component unmounts
    return () => {
      if (preview && !initialPreview) {
        URL.revokeObjectURL(preview);
      }
    };
  }, [preview, initialPreview]);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    if (file) {
      setFieldValue(name, file);
      setFileName(file.name);

      // Create preview URL for the image
      const previewUrl = URL.createObjectURL(file);
      if (preview && !initialPreview) {
        URL.revokeObjectURL(preview);
      }
      setPreview(previewUrl);
    }
  };

  const handleClearFile = () => {
    setFieldValue(name, null);
    setFileName("");

    if (preview && !initialPreview) {
      URL.revokeObjectURL(preview);
    }
    setPreview(null);
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Typography variant="body2" sx={{ color: "text.primary", mb: 1, ml: 1 }}>
        {label}
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          height: "200px",
          p: 3,
          justifyContent: "center",
          border: "1px dashed",
          borderColor: isError ? "error.main" : "divider",
          borderRadius: "10px",
          backgroundColor: "background.paper",
          transition: "border-color 0.2s",
          "&:hover": {
            borderColor: "primary.main",
          },
          position: "relative",
          overflow: "hidden",
        }}
      >
        {!preview ? (
          <>
            <CloudUploadIcon />
            <Button
              component="label"
              variant="contained"
              sx={{ mt: 1, backgroundColor: "background.paper" }}
              size="small"
            >
              <Typography variant="body2" sx={{ color: "text.primary" }}>
                Add Cover Image
              </Typography>
              <input
                hidden
                type="file"
                onChange={handleFileChange}
                accept={accept}
              />
            </Button>
          </>
        ) : (
          <Box
            sx={{
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              width: "100%",
              height: "100%",
            }}
          >
            <Box
              sx={{
                width: "100%",
                height: "100%",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                position: "relative",
                mb: 1,
              }}
            >
              {(() => {
                try {
                  new URL(preview);
                  return (
                    <Image
                      src={preview}
                      alt="Preview"
                      width={300}
                      height={180}
                      className="object-cover"
                    />
                  );
                } catch (error) {
                  return (
                    <Box
                      sx={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        width: 300,
                        height: 180,
                        backgroundColor: "background.paper",
                      }}
                    >
                      <ImageIcon className="w-10 h-10 text-gray-500" />
                    </Box>
                  );
                }
              })()}
            </Box>
            <Box
              sx={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                width: "100%",
              }}
            >
              <Typography variant="body2" sx={{ wordBreak: "break-all" }}>
                {fileName}
              </Typography>
              <Box sx={{ display: "flex", gap: 1 }}>
                <Button
                  component="label"
                  size="small"
                  sx={{ backgroundColor: "background.paper" }}
                >
                  <Typography variant="body2" sx={{ color: "text.primary" }}>
                    Change
                  </Typography>
                  <input
                    hidden
                    type="file"
                    onChange={handleFileChange}
                    accept={accept}
                  />
                </Button>
                <Button
                  onClick={handleClearFile}
                  color="error"
                  size="small"
                  startIcon={<ClearIcon />}
                >
                  Remove
                </Button>
              </Box>
            </Box>
          </Box>
        )}
      </Box>
      {isError && (
        <FormHelperText error sx={{ ml: 2 }}>
          {meta.error}
        </FormHelperText>
      )}
    </Box>
  );
};

export default FileField;
