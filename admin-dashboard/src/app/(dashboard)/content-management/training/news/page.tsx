"use client";

import {
  Box,
  Button,
  Checkbox,
  IconButton,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
  CircularProgress,
} from "@mui/material";
import Action from "@/assets/action.svg";
import { Edit } from "@mui/icons-material";
import { Delete } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import SubMenu, { useSubMenu, SubMenuItem } from "@/components/ui/SubMenu";

import { formatDate } from "@/lib/utils";
import Image from "next/image";
import { News } from "@/types/news.types";
import { useDeleteNews, useGetNews } from "@/hooks/useNews";
import { ConfirmDialog } from "@/components/ui";

const NewsPage = () => {
  const router = useRouter();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const {
    data: news,
    isLoading,
    isError,
  } = useGetNews(page, limit);

  const deleteNews = useDeleteNews();
  const [selectedNews, setSelectedNews] =
    useState<News | null>(null);

  const { anchorEl, open, handleOpen, handleClose } = useSubMenu();

  const handleAddNew = () => {
    router.push("./news/add-new");
  };

  const handleMenuOpen = (
    event: React.MouseEvent<HTMLElement>,
    news: News
  ) => {
    handleOpen(event);
    setSelectedNews(news);
  };

  const handleMenuClose = () => {
    handleClose();
  };

  const handleEditClick = () => {
    if (selectedNews?._id) {
      router.push(`./news/${selectedNews._id}`);
    }
    handleMenuClose();
  };

  const handleDeleteClick = () => {
    handleClose();
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (selectedNews?._id) {
      deleteNews.mutateAsync(selectedNews._id as string);
      setDeleteDialogOpen(false);
      setSelectedNews(null); // Reset after successful delete
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setSelectedNews(null); // Reset when canceling
  };

  const menuItems: SubMenuItem[] = [
    {
      id: "edit",
      label: "Edit",
      icon: <Edit fontSize="small" sx={{ color: "text.secondary" }} />,
      onClick: handleEditClick,
    },
    {
      id: "delete",
      label: "Delete",
      icon: <Delete fontSize="small" color="error" />,
      onClick: handleDeleteClick,
    },
  ];

  return (
    <Box p={3}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Typography variant="h5" fontWeight="bold">
          News
        </Typography>
        <Button
          onClick={handleAddNew}
          variant="contained"
          sx={{ background: "#3F6DFF" }}
        >
          + Add New
        </Button>
      </Box>

      {isLoading ? (
        <CircularProgress />
      ) : isError ? (
        <Typography color="error">Failed to load news.</Typography>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Date Created</TableCell>
                <TableCell align="center">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {news?.data?.map(
                (news: News, index: number) => (
                  <TableRow key={news._id || index}>
                    <TableCell sx={{ color: "#818181" }}>
                      {news.title || "N/A"}
                    </TableCell>
                    <TableCell sx={{ color: "#818181" }}>
                      {news.status|| "—"}
                    </TableCell>
                    <TableCell sx={{ color: "#818181" }}>
                      {formatDate(news.createdAt as string)}
                    </TableCell>
                    <TableCell align="center" sx={{ color: "#818181" }}>
                      <Box
                        sx={{
                          display: "flex",
                          justifyContent: "center",
                          gap: 1,
                        }}
                      >
                        <Image
                          src={Action}
                          alt="Action icon"
                          onClick={(e) => handleMenuOpen(e, news)}
                          width={20}
                          height={20}
                          style={{ cursor: "pointer" }}
                        />
                      </Box>
                    </TableCell>
                  </TableRow>
                )
              )}
            </TableBody>
          </Table>
        </TableContainer>
      )}

      <SubMenu
        items={menuItems}
        anchorEl={anchorEl}
        open={open}
        onClose={handleMenuClose}
      />
      <ConfirmDialog
        open={deleteDialogOpen}
        onClose={handleDeleteCancel}
        onConfirm={handleDeleteConfirm}
        title="Delete News?"
        message="Are you sure you want to delete this News? This action cannot be undone."
      />
    </Box>
  );
};

export default NewsPage;
