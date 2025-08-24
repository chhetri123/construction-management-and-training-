import { useState, useEffect } from "react";
import { Box, Typography, FormHelperText, Button } from "@mui/material";
import { useField } from "formik";

export interface MultiFileUploadProps {
  name: string;
  label: string;
  required?: boolean;
  maxFiles?: number;
  fullWidth?: boolean;
  initialValues?: (string | File)[];
  error?: string;
  onFilesChange: (files: (File | string)[]) => void;
}

const MultiFileUpload: React.FC<MultiFileUploadProps> = ({
  name,
  label,
  required = false,
  maxFiles = 5,
  initialValues = [],
  fullWidth = false,
  error,
  onFilesChange,
}) => {
  const [field, meta, helpers] = useField(name);
  const [files, setFiles] = useState<(File | string)[]>(initialValues);
  const [previews, setPreviews] = useState<
    { url: string; type: string; name: string; isExisting: boolean }[]
  >([]);

  const isError = meta.touched && Boolean(meta.error);

  useEffect(() => {
    // Initialize previews from initial values
    const initialPreviews = (initialValues || []).map((file, index) => {
      if (typeof file === "string") {
        // Existing file URL
        const urlParts = file.split("/");
        const fileName =
          urlParts[urlParts.length - 1] || `Existing file ${index + 1}`;
        return {
          url: file,
          type: file.toLowerCase().includes(".pdf")
            ? "application/pdf"
            : "image/jpeg",
          name: fileName,
          isExisting: true,
        };
      } else {
        // File object
        return {
          url: URL.createObjectURL(file),
          type: file.type,
          name: file.name,
          isExisting: false,
        };
      }
    });
    setPreviews(initialPreviews);
    setFiles(initialValues);
    helpers.setValue(initialValues);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialValues]);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);

    if (files.length + selectedFiles.length > maxFiles) {
      alert(`You can only upload up to ${maxFiles} files`);
      return;
    }

    const newFiles = [...files, ...selectedFiles];
    setFiles(newFiles);
    helpers.setValue(newFiles);
    onFilesChange(newFiles);

    // Create new previews for added files
    const newPreviews = selectedFiles.map((file) => ({
      url: URL.createObjectURL(file),
      type: file.type,
      name: file.name,
      isExisting: false,
    }));

    setPreviews([...previews, ...newPreviews]);

    // Clear the input
    e.target.value = "";
  };

  const handleRemoveFile = (index: number) => {
    const newFiles = files.filter((_, i) => i !== index);
    const newPreviews = previews.filter((_, i) => i !== index);

    // Revoke object URL for File objects to prevent memory leaks
    if (!previews[index].isExisting) {
      URL.revokeObjectURL(previews[index].url);
    }

    setFiles(newFiles);
    setPreviews(newPreviews);
    helpers.setValue(newFiles);
    onFilesChange(newFiles);
  };

  const remainingSlots = maxFiles - files.length;

  return (
    <Box sx={{ mb: 2, width: fullWidth ? "100%" : "auto" }}>
      <Typography
        variant="body2"
        sx={{
          mb: 1,
          color: "text.secondary",
          fontWeight: 500,
        }}
      >
        {label} {required && "*"} ({files.length}/{maxFiles})
      </Typography>

      {/* Upload Area */}
      {remainingSlots > 0 && (
        <Box
          sx={{
            position: "relative",
            mb: 2,
          }}
        >
          <input
            type="file"
            name={name}
            onChange={handleFileChange}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              opacity: 0,
              cursor: "pointer",
              zIndex: 10,
            }}
            accept=".jpg,.jpeg,.png,.pdf"
            multiple={remainingSlots > 1}
          />
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              height: "56px",
              width: "100%",
              borderRadius: "10px",
              border: isError ? "1px solid #FF7678" : "1px solid #333",
              backgroundColor: "background.paper",
              cursor: "pointer",
              transition: "background-color 0.2s",
              "&:hover": {
                backgroundColor: "rgba(255, 255, 255, 0.05)",
              },
            }}
          >
            <Typography sx={{ color: "text.secondary" }}>
              Upload files ({remainingSlots} remaining)
            </Typography>
          </Box>
        </Box>
      )}

      {/* Files Preview */}
      {files.length > 0 && (
        <Box sx={{ mb: 2 }}>
          {previews.map((preview, index) => (
            <Box
              key={index}
              sx={{
                p: 2,
                mb: 1,
                borderRadius: "8px",
                backgroundColor: "rgba(255, 255, 255, 0.05)",
                border: "1px solid #333",
              }}
            >
              <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
                {/* Image Preview */}
                {preview.type.startsWith("image/") && (
                  <Box sx={{ flexShrink: 0 }}>
                    <img
                      src={preview.url}
                      alt={`Preview ${index + 1}`}
                      style={{
                        width: "48px",
                        height: "48px",
                        objectFit: "cover",
                        borderRadius: "4px",
                        border: "1px solid #333",
                      }}
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  </Box>
                )}

                {/* PDF Icon */}
                {preview.type === "application/pdf" && (
                  <Box
                    sx={{
                      flexShrink: 0,
                      width: "48px",
                      height: "48px",
                      backgroundColor: "#fee2e2",
                      borderRadius: "4px",
                      border: "1px solid #333",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="#dc2626"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                    </svg>
                  </Box>
                )}

                {/* File Info */}
                <Box sx={{ flex: 1, minWidth: 0 }}>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "text.primary",
                      fontWeight: 500,
                      whiteSpace: "nowrap",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                    }}
                  >
                    {preview.name}
                  </Typography>
                  <Typography
                    variant="caption"
                    sx={{ color: "text.secondary" }}
                  >
                    {preview.isExisting ? "Existing file" : preview.type}
                  </Typography>
                </Box>

                {/* Remove Button */}
                <Button
                  onClick={() => handleRemoveFile(index)}
                  sx={{
                    minWidth: "auto",
                    p: 1,
                    color: "text.secondary",
                    "&:hover": {
                      color: "#FF7678",
                      backgroundColor: "rgba(255, 118, 120, 0.1)",
                    },
                  }}
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </Button>
              </Box>
            </Box>
          ))}
        </Box>
      )}

      {isError && (
        <FormHelperText error sx={{ ml: 2 }}>
          {meta.error}
        </FormHelperText>
      )}
    </Box>
  );
};

export default MultiFileUpload;
