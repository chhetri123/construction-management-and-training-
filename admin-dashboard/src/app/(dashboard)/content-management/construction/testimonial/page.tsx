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
import { ConfirmDialog } from "@/components/ui";
import { formatDate } from "@/lib/utils";
import Image from "next/image";
import { useDeleteConstructionTestimonial, useGetConstructionTestimonials } from "@/hooks/useConstructionTestimonial";
import { ConstructionTestimonialData } from "@/types/construction-testimonial.types";

const Testimonial = () => {
  const router = useRouter();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);
  const {
    data: testimonials,
    isLoading,
    isError,
  } = useGetConstructionTestimonials(page, limit);

  const deleteTestimonial = useDeleteConstructionTestimonial();
  const [selectedTestimonial, setSelectedTestimonial] =
    useState<ConstructionTestimonialData | null>(null);

  const { anchorEl, open, handleOpen, handleClose } = useSubMenu();

  const handleAddNew = () => {
    router.push("./testimonial/add-new");
  };

  const handleMenuOpen = (
    event: React.MouseEvent<HTMLElement>,
    testimonial: ConstructionTestimonialData
  ) => {
    handleOpen(event);
    setSelectedTestimonial(testimonial);
  };

  const handleMenuClose = () => {
    handleClose();
  };

  const handleEditClick = () => {
    if (selectedTestimonial?._id) {
      router.push(`./testimonial/${selectedTestimonial._id}`);
    }
    handleMenuClose();
  };

  const handleDeleteClick = () => {
    handleClose();
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    if (selectedTestimonial?._id) {
      deleteTestimonial.mutateAsync(selectedTestimonial._id as string);
      setDeleteDialogOpen(false);
      setSelectedTestimonial(null); // Reset after successful delete
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setSelectedTestimonial(null); // Reset when canceling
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
          Testimonial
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
        <Typography color="error">Failed to load testimonials.</Typography>
      ) : (
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Description</TableCell>
                <TableCell>Position</TableCell>
                <TableCell>Date</TableCell>
                <TableCell align="center">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {testimonials?.data?.map(
                (testimonial: ConstructionTestimonialData, index: number) => (
                  <TableRow key={testimonial._id || index}>
                    <TableCell sx={{ color: "#818181" }}>
                      {testimonial.name || "N/A"}
                    </TableCell>
                    <TableCell sx={{ color: "#818181" }}>
                      {testimonial.description || "—"}
                    </TableCell>
                    <TableCell sx={{ color: "#818181" }}>
                      {testimonial.position || "—"}
                    </TableCell>
                    <TableCell sx={{ color: "#818181" }}>
                      {formatDate(testimonial.createdAt as string)}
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
                          onClick={(e) => handleMenuOpen(e, testimonial)}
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
        title="Delete Testimonial?"
        message="Are you sure you want to delete this testimonial? This action cannot be undone."
      />
    </Box>
  );
};

export default Testimonial;
