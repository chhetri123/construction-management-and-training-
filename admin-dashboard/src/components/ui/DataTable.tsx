"use client";
import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Checkbox,
} from "@mui/material";
import { Pagination as PaginationType } from "@/types/pagination.types";
import { Pagination } from "./Pagination";

export interface Column {
  id: string;
  label: string;
  minWidth?: number;
  align?: "left" | "right" | "center";
  format?: (value: any, row?: any) => React.ReactNode;
}
interface DataTableProps {
  columns: Column[];
  data: any[];
  selectable?: boolean;
  withActions?: boolean;
  onViewItem?: (item: any) => void;
  pagination?: PaginationType;
  onPageChange?: (page: number) => void;
  onRowsPerPageChange?: (rowsPerPage: number) => void;
  showPagination?: boolean;
  paginationProps?: any;
}

export default function DataTable({
  columns,
  data,
  selectable = false,
  pagination,
  onPageChange,
  onRowsPerPageChange,
  showPagination = true,
  paginationProps = {},
}: DataTableProps) {
  const [selected, setSelected] = useState<number[]>([]);

  const handleSelectRow = (index: number) => {
    const selectedIndex = selected.indexOf(index);
    let newSelected: number[] = [];

    if (selectedIndex === -1) {
      newSelected = [...selected, index];
    } else {
      newSelected = selected.filter((item) => item !== index);
    }

    setSelected(newSelected);
  };

  const isSelected = (index: number) => selected.indexOf(index) !== -1;

  return (
    <Paper
      sx={{
        width: "100%",
        overflow: "hidden",
        boxShadow: "none",
        bgcolor: "transparent",
      }}
    >
      <TableContainer sx={{ maxHeight: "100%" }}>
        <Table stickyHeader aria-label="sticky table">
          <TableHead>
            <TableRow>
              {selectable && <TableCell></TableCell>}
              {columns.map((column, index) => (
                <TableCell
                  key={column.id + index}
                  align={column.align || "left"}
                  style={{
                    minWidth: column.minWidth,
                    fontWeight: 800,
                    backgroundColor: "#0A111A",
                  }}
                >
                  {column.label}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {data.map((row, index) => {
              const isRowSelected = isSelected(index);

              return (
                <TableRow
                  hover
                  role="checkbox"
                  aria-checked={isRowSelected}
                  tabIndex={-1}
                  key={index}
                  selected={isRowSelected}
                  sx={{
                    "&:last-child td, &:last-child th": { border: 0 },
                    color: "text.secondary",
                  }}
                >
                  {selectable && (
                    <TableCell
                      padding="checkbox"
                      sx={{ color: "text.secondary", fontSize: "10px" }}
                    >
                      <Checkbox
                        checked={isRowSelected}
                        onChange={() => handleSelectRow(index)}
                        inputProps={{
                          "aria-labelledby": `table-row-${index}`,
                        }}
                      />
                    </TableCell>
                  )}

                  {columns.map((column) => {
                    const value = row[column.id];
                    return (
                      <TableCell
                        key={column.id}
                        align={column.align || "left"}
                        sx={{
                          color: "text.secondary",
                          fontSize: "14px",
                          fontWeight: 800,
                        }}
                      >
                        {column.format ? column.format(value, row) : value}
                      </TableCell>
                    );
                  })}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </TableContainer>

      {showPagination && (
        <Pagination
          pagination={pagination}
          totalItems={data.length}
          onPageChange={onPageChange}
          onRowsPerPageChange={onRowsPerPageChange}
          {...paginationProps}
        />
      )}
    </Paper>
  );
}
