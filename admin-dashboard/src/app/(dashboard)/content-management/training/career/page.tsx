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
import { Edit } from "@mui/icons-material";
import Action from "@/assets/action.svg";
import Arrow from "@/assets/arrow.svg";
import { Delete } from "lucide-react";
import { useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import SubMenu, { useSubMenu, SubMenuItem } from "@/components/ui/SubMenu";
import { ConfirmDialog } from "@/components/ui";
import { useDeleteCareer, useGetCareers } from "@/hooks/useCareer";
import { Career } from "@/types/career.types";
import Image from "next/image";
import { Pagination } from "@/components/ui/Pagination";
import { useSearchParams } from "next/navigation";

const CareerPage = () => {
  const router = useRouter();
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const searchParams = useSearchParams();
  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "10", 10);

  const {
    data: careers,
    isLoading,
    isError,
  } = useGetCareers({
    page,
    limit,
  });
  const deleteCareer = useDeleteCareer();
  const [selectedCareer, setSelectedCareer] = useState<Career | null>(null);

  const { anchorEl, open, handleOpen, handleClose } = useSubMenu();

  const pagination = careers?.pagination;

  const updateURLParams = useCallback(
    (newParams: { page?: number; limit?: number; search?: string }) => {
      const params = new URLSearchParams(searchParams.toString());

      if (newParams.page !== undefined) {
        params.set("page", newParams.page.toString());
      }
      if (newParams.limit !== undefined) {
        params.set("limit", newParams.limit.toString());
      }
      if (newParams.search !== undefined) {
        if (newParams.search) {
          params.set("search", newParams.search);
        } else {
          params.delete("search");
        }
      }

      router.replace(`./career?${params.toString()}`);
    },
    [searchParams, router]
  );
  const handleAddNew = () => {
    router.push("./career/add-new");
  };

  const handleMenuOpen = (
    event: React.MouseEvent<HTMLElement>,
    career: Career
  ) => {
    handleOpen(event);
    setSelectedCareer(career);
  };

  const handleMenuClose = () => {
    handleClose();
  };

  const handleEditClick = () => {
    if (selectedCareer?._id) {
      router.push(`./career/${selectedCareer._id}`);
    }
    handleMenuClose();
  };

  const handleDeleteClick = () => {
    handleClose();
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = () => {
    deleteCareer.mutateAsync(selectedCareer?._id as string);
    setDeleteDialogOpen(false);
    setSelectedCareer(null);
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setSelectedCareer(null);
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

  const handlePageChange = useCallback(
    (newPage: number) => {
      updateURLParams({ page: newPage });
    },
    [updateURLParams]
  );

  const handleRowsPerPageChange = useCallback(
    (newLimit: number) => {
      updateURLParams({ limit: newLimit, page: 1 });
    },
    [updateURLParams]
  );

  return (
    <Box p={3}>
      <Box
        display="flex"
        justifyContent="space-between"
        alignItems="center"
        mb={2}
      >
        <Typography variant="h5" fontWeight="bold">
          Career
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
        <Typography color="error">Failed to load careers.</Typography>
      ) : (
        <Paper>
          <TableContainer component={Paper}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell>Job Title</TableCell>
                  <TableCell>Work Field</TableCell>
                  <TableCell>Salary Range</TableCell>
                  <TableCell>Status</TableCell>
                  <TableCell align="center">Action</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {careers?.data?.map((career: Career, index: number) => (
                  <TableRow key={career.title || index}>
                    <TableCell>{career.title || "N/A"}</TableCell>
                    <TableCell>{career.work_field || "—"}</TableCell>
                    <TableCell>{career.salary_range || "—"}</TableCell>
                    <TableCell>{career.status || "—"}</TableCell>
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
                          onClick={(e) => handleMenuOpen(e, career)}
                          width={20}
                          height={20}
                          style={{ cursor: "pointer" }}
                        />
                      </Box>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
          <Pagination
            pagination={pagination}
            totalItems={careers?.pagination?.totalDocs}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
          />
        </Paper>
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
        title="Delete Career?"
        message="Are you sure you want to delete this career? This action cannot be undone."
      />
    </Box>
  );
};

export default CareerPage;
