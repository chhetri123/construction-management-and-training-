import React from "react";
import {
  Dialog,
  DialogContent,
  DialogActions,
  Box,
  Typography,
  useTheme,
  Button,
} from "@mui/material";
import CheckCircleIcon from "@mui/icons-material/CheckCircle";
import { ApproveIcon } from "@/assets/icons";

export default function KYCApprovalDialog({
  open,
  onClose,
  onApprove,
  loading = false,
}: {
  open: boolean;
  onClose: () => void;
  onApprove: () => void;
  loading?: boolean;
}) {
  return (
    <Dialog
      open={open}
      onClose={onClose}
      PaperProps={{
        sx: {
          bgcolor: "#0D1520",
          borderRadius: "24px",
          minWidth: 420,
          p: 0,
        },
      }}
    >
      <DialogContent
        sx={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          pt: 4,
          pb: 2,
        }}
      >
        <Box
          sx={{
            bgcolor: "#FFE0B2",
            borderRadius: "50%",
            width: 80,
            height: 80,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            mb: 2,
          }}
        >
          <ApproveIcon />
        </Box>
        <Typography
          variant="h5"
          fontWeight={600}
          color="#fff"
          align="center"
          sx={{ mb: 1 }}
        >
          Are you sure you want to <br /> approve this KYC?
        </Typography>
        <Typography
          color="#A0A3BD"
          align="center"
          sx={{ fontSize: 16, mb: 2, fontWeight: 400 }}
        >
          Once approved, the student will be eligible <br />
          to enroll in courses on the platform.
        </Typography>
      </DialogContent>
      <DialogActions
        sx={{
          justifyContent: "center",
          gap: 2,
          pb: 3,
        }}
      >
        <Button
          onClick={onClose}
          variant="contained"
          sx={{
            bgcolor: "#E4E4E4",
            color: "#222",
            borderRadius: "12px",
            minWidth: 120,
            fontWeight: 500,
            fontSize: 18,
            boxShadow: "none",
            "&:hover": { bgcolor: "#d1d1d1" },
          }}
        >
          Cancel
        </Button>
        <Button
          onClick={onApprove}
          variant="contained"
          disabled={loading}
          sx={{
            bgcolor: "#F88F21",
            color: "#fff",
            borderRadius: "12px",
            minWidth: 120,
            fontWeight: 500,
            fontSize: 18,
            boxShadow: "none",
            "&:hover": { bgcolor: "#e07c13" },
          }}
        >
          Yes
        </Button>
      </DialogActions>
    </Dialog>
  );
}
