"use client";

import React, { useEffect, useState } from "react";
import {
  Paper,
  Box,
  Typography,
  Button,
  IconButton,
  CircularProgress,
  Link,
} from "@mui/material";
import DownloadIcon from "@mui/icons-material/Download";
import EditIcon from "@mui/icons-material/Edit";
import PictureAsPdfIcon from "@mui/icons-material/PictureAsPdf";
import ImageIcon from "@mui/icons-material/Image";
import InsertDriveFileIcon from "@mui/icons-material/InsertDriveFileOutlined";
import { getImageUrl } from "@/lib/utils";

function formatBytes(bytes: number) {
  if (bytes < 1024) return bytes + " B";
  if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + " KB";
  return (bytes / (1024 * 1024)).toFixed(1) + " MB";
}

function getFileIcon(name: string) {
  const ext = name.split(".").pop()?.toLowerCase();
  if (ext === "pdf") return <PictureAsPdfIcon sx={{ color: "#F88F21" }} />;
  if (["jpg", "jpeg", "png", "gif", "bmp", "webp"].includes(ext || ""))
    return <ImageIcon sx={{ color: "#A3F7B5" }} />;
  return <InsertDriveFileIcon sx={{ color: "#B3B3B3" }} />;
}

const handleDownload = async (url: string, name: string) => {
  try {
    const response = await fetch(getImageUrl(url));
    const blob = await response.blob();
    const downloadUrl = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = downloadUrl;
    link.download = name;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(downloadUrl);
  } catch (error) {
    console.error("Error downloading file:", error);
  }
};

const handleDownloadAll = async (files: { url: string; name: string }[]) => {
  for (const file of files) {
    await handleDownload(file.url, file.name);
  }
};

// Fetch file size from URL (HEAD request)
async function fetchFileSize(url: string): Promise<number | null> {
  try {
    const res = await fetch(getImageUrl(url), { method: "HEAD" });
    const size = res.headers.get("content-length");

    return size ? parseInt(size, 10) : null;
  } catch {
    return null;
  }
}

export default function FilesCard({
  files,
  title,
}: {
  files: { name: string; url: string }[];
  title?: string;
}) {
  const [sizes, setSizes] = useState<(number | null)[]>([]);

  if (files.length === 0)
    return (
      <Typography color="#B3B3B3" fontSize={14}>
        No files
      </Typography>
    );

  useEffect(() => {
    Promise.all(files.map((f) => fetchFileSize(f.url))).then(setSizes);
  }, [files]);

  return (
    <Paper
      sx={{
        flex: 1.2,
        bgcolor: "background.paper",
        p: 4,
        borderRadius: "16px",
        minWidth: "auto",
        maxWidth: "auto",
        display: "flex",
        flexDirection: "column",
        gap: 2,
      }}
    >
      <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
        <Typography variant="h6" fontWeight={600} color="text.primary">
          {title || "Files"}
        </Typography>
        <Box flex={1} />
        <Button
          variant="contained"
          size="small"
          sx={{
            bgcolor: "#FFE0B2",
            color: "#F88F21",
            fontWeight: 600,
            borderRadius: 2,
            textTransform: "none",
            px: 2.5,
            py: 0.5,
            fontSize: 14,
            boxShadow: "none",
            mr: 1,
            "&:hover": { bgcolor: "#FFD699" },
          }}
          startIcon={<DownloadIcon />}
          onClick={() => handleDownloadAll(files)}
        >
          Download all
        </Button>
      </Box>
      {files.map((file, idx) => (
        <Box
          key={idx}
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            py: 1,
            borderBottom:
              idx !== files.length - 1 ? "1px solid #232B36" : "none",
          }}
        >
          <Link
            href={getImageUrl(file.url)}
            target="_blank"
            sx={{ textDecoration: "none" }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              {getFileIcon(file.name)}
              <Typography color="#fff" fontSize={15}>
                {file.name}
              </Typography>
            </Box>
          </Link>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            {sizes[idx] === undefined ? (
              <CircularProgress size={16} color="inherit" />
            ) : (
              <Typography color="#B3B3B3" fontSize={15}>
                {sizes[idx] !== null ? formatBytes(sizes[idx]!) : "?"}
              </Typography>
            )}
            <IconButton
              size="small"
              sx={{ color: "#F88F21" }}
              onClick={() => handleDownload(file.url, file.name)}
            >
              <DownloadIcon fontSize="small" />
            </IconButton>
          </Box>
        </Box>
      ))}
    </Paper>
  );
}
