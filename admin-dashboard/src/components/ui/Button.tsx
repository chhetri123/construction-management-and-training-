import {
  Button as MuiButton,
  ButtonProps as MuiButtonProps,
  SxProps,
  Theme,
} from "@mui/material";
import React from "react";

interface ButtonProps extends Omit<MuiButtonProps, "variant"> {
  variant?: "primary" | "secondary" | "text" | "outlined";
  size?: "small" | "medium" | "large";
  fullWidth?: boolean;
  sx?: SxProps<Theme>;
}

export default function Button({
  children,
  variant = "primary",
  size = "medium",
  fullWidth = false,
  sx = {},
  ...props
}: ButtonProps) {
  // Map custom variants to MUI variants and styles
  let muiVariant: MuiButtonProps["variant"] = "contained";
  let buttonSx: SxProps<Theme> = {};

  switch (variant) {
    case "primary":
      muiVariant = "contained";
      buttonSx = {
        bgcolor: "primary.main",
        color: "white",
        borderRadius: "30px",
      };
      break;
    case "secondary":
      muiVariant = "contained";
      buttonSx = {
        bgcolor: "secondary.main",
        color: "white",
        borderRadius: "30px",
        boxShadow: "none",
        "&:hover": {
          bgcolor: "none",
          boxShadow: "none",
        },
      };
      break;
    case "text":
      muiVariant = "text";
      break;
    case "outlined":
      muiVariant = "outlined";
      break;
  }

  // Size styling
  let sizeStyles: SxProps<Theme> = {};
  switch (size) {
    case "small":
      sizeStyles = {
        fontSize: "0.8125rem",
        padding: "4px 10px",
      };
      break;
    case "medium":
      sizeStyles = {
        fontSize: "0.875rem",
        padding: "6px 16px",
      };
      break;
    case "large":
      sizeStyles = {
        fontSize: "0.9375rem",
        padding: "8px 22px",
      };
      break;
  }

  return (
    <MuiButton
      variant={muiVariant}
      fullWidth={fullWidth}
      sx={{
        borderRadius: "4px",
        textTransform: "none",
        fontWeight: 500,
        ...buttonSx,
        ...sizeStyles,
        ...sx,
      }}
      {...props}
    >
      {children}
    </MuiButton>
  );
}
