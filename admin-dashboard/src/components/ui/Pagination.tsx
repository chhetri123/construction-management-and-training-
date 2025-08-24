import React from "react";
import { Box, Typography, TablePagination } from "@mui/material";
import { Pagination as PaginationType } from "@/types/pagination.types";

interface PaginationProps {
  pagination?: PaginationType;
  totalItems?: number;
  onPageChange?: (page: number) => void;
  onRowsPerPageChange?: (rowsPerPage: number) => void;
  rowsPerPageOptions?: number[];
  showResultsText?: boolean;
  resultsTextVariant?: "body1" | "body2" | "caption";
  component?: React.ElementType;
  sx?: any;
}

export const Pagination: React.FC<PaginationProps> = ({
  pagination,
  totalItems,
  onPageChange,
  onRowsPerPageChange,
  rowsPerPageOptions = [5, 10, 25, 50, 100],
  showResultsText = true,
  resultsTextVariant = "body2",
  component = "div",
  sx = {},
}) => {
  const currentPage = pagination?.page || 1;
  const currentLimit = pagination?.limit || 10;
  const total = pagination?.totalDocs || totalItems || 0;

  const handleChangePage = (event: unknown, newPage: number) => {
    if (onPageChange) {
      onPageChange(newPage + 1); // Convert from 0-based (MUI) to 1-based (backend)
    }
  };

  const handleChangeRowsPerPage = (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const newRowsPerPage = parseInt(event.target.value, 10);
    if (onRowsPerPageChange) {
      onRowsPerPageChange(newRowsPerPage);
    }
  };

  const startItem = (currentPage - 1) * currentLimit + 1;
  const endItem = Math.min(currentPage * currentLimit, total);

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        p: 2,
        ...sx,
      }}
    >
      {showResultsText && (
        <Typography variant={resultsTextVariant} color="text.secondary">
          {total > 0 ? (
            <>
              Showing {startItem}-{endItem} of {total} results
            </>
          ) : (
            "No results found"
          )}
        </Typography>
      )}

      <TablePagination
        component={component}
        count={total}
        page={currentPage - 1} // Convert to 0-based for MUI
        onPageChange={handleChangePage}
        rowsPerPage={currentLimit}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={rowsPerPageOptions}
        sx={{
          color: "white",
          ".MuiTablePagination-toolbar": {
            pl: 0,
          },
          ".MuiTablePagination-selectIcon": {
            color: "white",
          },
          ".MuiTablePagination-displayedRows, .MuiTablePagination-selectLabel":
            {
              m: 0,
            },
        }}
      />
    </Box>
  );
};

export default Pagination;
