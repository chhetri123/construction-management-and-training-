import React from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Avatar,
  Box,
  Typography,
  Button as MuiButton,
  IconButton,
} from "@mui/material";
import { ChevronRight } from "@mui/icons-material";
import { MoreHoriz } from "@mui/icons-material";
import { EnrolledStudent } from "@/types/student.types";
import { useRouter } from "next/navigation";
import { StudentStatusBadge } from "@/components/ui/StatusBadge";
import { formatDate } from "@/lib/utils";
import { User } from "@/types/user.types";
import { Pagination as PaginationType } from "@/types/pagination.types";
import { Pagination } from "@/components/ui";

interface EnrolledStudentsTableProps {
  students: EnrolledStudent[];
  onActionClick?: (student: User) => void;
  pagination: PaginationType;
  showPagination?: boolean;
  paginationProps?: any;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (rowsPerPage: number) => void;
}

const EnrolledStudentsTable: React.FC<EnrolledStudentsTableProps> = ({
  students,
  onActionClick,
  pagination,
  onPageChange,
  onRowsPerPageChange,
  showPagination = true,
  paginationProps = {},
}) => {
  const router = useRouter();
  return (
    <Paper>
      <TableContainer
        component={Paper}
        sx={{ boxShadow: "0 2px 4px rgba(0,0,0,0.05)" }}
      >
        <Table>
          <TableHead sx={{ bgcolor: "background.default" }}>
            <TableRow>
              <TableCell>Name </TableCell>
              <TableCell>Date of Admit</TableCell>
              <TableCell>Course Name </TableCell>
              <TableCell>Language</TableCell>
              <TableCell>Contact</TableCell>
              <TableCell>Fee</TableCell>
              <TableCell>Status</TableCell>
              <TableCell align="left">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {students.map((student) => (
              <TableRow
                key={student._id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row" sx={{ width: "200px" }}>
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Avatar
                      sx={{
                        bgcolor: "primary.main",
                        width: 30,
                        height: 30,
                        mr: 2,
                      }}
                    >
                      {student.user.first_name.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle2" fontWeight={500}>
                        {student.user.first_name} {student.user.last_name}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell sx={{ width: "130px" }}>
                  {formatDate(student.createdAt)}
                </TableCell>
                <TableCell sx={{ width: "320px" }}>
                  <Typography noWrap>{student.course.title}</Typography>
                </TableCell>
                <TableCell>{student?.schedule?.language || "N/A"}</TableCell>
                <TableCell>
                  {student.user?.kyc?.phone_code} {student.user.kyc?.phone_no}
                </TableCell>
                <TableCell>{student.course.price}</TableCell>
                <TableCell>
                  <StudentStatusBadge status={student.user.status} />
                </TableCell>
                <TableCell align="right">
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <IconButton
                      size="small"
                      onClick={() => onActionClick?.(student?.user)}
                      sx={{
                        color: "text.secondary",
                        backgroundColor: "background.paper",
                        borderRadius: "50%",
                      }}
                    >
                      <MoreHoriz />
                    </IconButton>
                    <IconButton
                      onClick={() =>
                        router.push(`/students/${student.user._id}/details`)
                      }
                      size="small"
                      sx={{
                        color: "text.secondary",
                        backgroundColor: "background.paper",
                        borderRadius: "50%",
                      }}
                    >
                      <ChevronRight />
                    </IconButton>
                  </Box>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>

      {showPagination && (
        <Pagination
          pagination={pagination}
          totalItems={pagination?.totalDocs || 0}
          onPageChange={onPageChange}
          onRowsPerPageChange={onRowsPerPageChange}
          {...paginationProps}
        />
      )}
    </Paper>
  );
};

export default EnrolledStudentsTable;
