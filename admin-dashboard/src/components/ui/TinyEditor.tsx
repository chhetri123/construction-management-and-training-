"use client";
import React from "react";
import { Editor } from "@tinymce/tinymce-react";
import { config } from "@/config/env";
import { Box, Typography } from "@mui/material";

interface TinyEditorProps {
  value?: string;
  onChange?: (content: string) => void;
  onBlur?: () => void;
  placeholder?: string;
  height?: number;
  label?: string;
  error?: boolean;
  helperText?: string;
  disabled?: boolean;
  toolbar?: string;
  plugins?: string;
  menubar?: boolean;
}

const TinyEditor: React.FC<TinyEditorProps> = ({
  value = "",
  onChange,
  onBlur,
  placeholder = "Start typing...",
  height = 300,
  label,
  error = false,
  helperText,
  disabled = false,
  toolbar = "undo redo | blocks fontfamily fontsize | bold italic underline strikethrough | link image media table | align lineheight | numlist bullist indent outdent | emoticons charmap | removeformat",
  plugins = "anchor autolink charmap codesample emoticons image link lists media searchreplace table visualblocks wordcount",
  menubar = false,
}) => {
  const handleEditorChange = (content: string) => {
    if (onChange) {
      onChange(content);
    }
  };

  return (
    <Box sx={{ mb: 2 }}>
      {label && (
        <Typography
          variant="body2"
          sx={{
            mb: 1,
            color: error ? "error.main" : "text.primary",
            fontWeight: 500,
          }}
        >
          {label}
        </Typography>
      )}

      <Box
        sx={{
          "& .tox-tinymce": {
            border: error ? "1px solid #f44336" : "1px solid #666",
            borderRadius: 1,
          },
          "& .tox-editor-header": {
            backgroundColor: "#1a1a1a",
            borderBottom: "1px solid #333",
          },
          "& .tox-edit-area": {
            backgroundColor: "#0a0a0a",
          },
          "& .tox-edit-area__iframe": {
            backgroundColor: "#0a0a0a !important",
          },
        }}
      >
        <Editor
          apiKey={config.tinyApiKey}
          value={value}
          onEditorChange={handleEditorChange}
          onBlur={onBlur}
          disabled={disabled}
          init={{
            height,
            menubar,
            plugins,
            toolbar,
            placeholder,
            skin: "oxide-dark",
            content_css: "dark",
            branding: false,
            statusbar: false,
            resize: false,
            content_style: `
              body { 
                font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, sans-serif; 
                font-size: 14px;
                color: #ffffff;
                background-color: #0a0a0a;
              }
            `,
            setup: (editor: any) => {
              editor.on("init", () => {
                // Additional setup if needed
              });
            },
          }}
        />
      </Box>

      {helperText && (
        <Typography
          variant="caption"
          sx={{
            color: error ? "error.main" : "text.secondary",
            mt: 0.5,
            display: "block",
          }}
        >
          {helperText}
        </Typography>
      )}
    </Box>
  );
};

export default TinyEditor;
