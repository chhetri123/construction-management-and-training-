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
  Chip,
  IconButton,
} from "@mui/material";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import { StudentStatusBadge } from "@/components/ui/StatusBadge";
import { User } from "@/types/user.types";
import { ChevronRight } from "@mui/icons-material";
import { formatDate } from "@/lib/utils";
import { MoreHoriz } from "@mui/icons-material";
import { useRouter } from "next/navigation";
import { Pagination as PaginationType } from "@/types/pagination.types";
import { Pagination } from "@/components/ui";

interface RegisterStudentsTableProps {
  students: User[];
  onActionClick?: (student: User) => void;
  onApprove?: (student: User) => void;
  onReject?: (student: User) => void;
  pagination: PaginationType;
  onPageChange: (page: number) => void;
  onRowsPerPageChange: (rowsPerPage: number) => void;
  showPagination?: boolean;
  paginationProps?: any;
}

const RegisterStudentsTable: React.FC<RegisterStudentsTableProps> = ({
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
              <TableCell>Student</TableCell>
              <TableCell>Registration Date</TableCell>
              <TableCell>Email</TableCell>
              <TableCell>KYC Status</TableCell>
              <TableCell>User Status</TableCell>
              <TableCell align="left">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {students.map((student) => (
              <TableRow
                key={student._id}
                sx={{ "&:last-child td, &:last-child th": { border: 0 } }}
              >
                <TableCell component="th" scope="row">
                  <Box sx={{ display: "flex", alignItems: "center" }}>
                    <Avatar
                      sx={{
                        bgcolor: "primary.main",
                        width: 40,
                        height: 40,
                        mr: 2,
                      }}
                    >
                      {student.first_name.charAt(0)}
                    </Avatar>
                    <Box>
                      <Typography variant="subtitle2" fontWeight={500}>
                        {student.first_name} {student.last_name}
                      </Typography>
                    </Box>
                  </Box>
                </TableCell>
                <TableCell>{formatDate(student.createdAt)}</TableCell>
                <TableCell>{student.email}</TableCell>
                <TableCell>
                  <StudentStatusBadge
                    status={
                      student.kyc_verified ? "registered" : "notRegistered"
                    }
                  />
                </TableCell>
                <TableCell>
                  <StudentStatusBadge status={student.status} />
                </TableCell>
                <TableCell align="right">
                  <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
                    <IconButton
                      size="small"
                      onClick={() => onActionClick?.(student)}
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
                        router.push(`/students/${student._id}/details`)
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
      {showPagination && pagination && (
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

export default RegisterStudentsTable;
