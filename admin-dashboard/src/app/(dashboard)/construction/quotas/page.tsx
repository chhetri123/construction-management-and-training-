"use client";
import { Box, Typography, IconButton, Skeleton, Avatar } from "@mui/material";
import Button from "@/components/ui/Button";
import { useCallback, useEffect, useState } from "react";
import DataTable, { Column } from "@/components/ui/DataTable";
import { ChevronRight } from "@mui/icons-material";
import { useRouter, useSearchParams } from "next/navigation";
import SearchInput from "@/components/ui/SearchInput";
import { useQuotas } from "@/hooks/useQuotas";
import { formatDate } from "@/lib/utils";
import { projectTypes, QuotaResponse } from "@/types/quota.types";
import BlastModal from "@/components/construction/BlastModal";
import { useWhatsAppBulkBlast } from "@/hooks/useWhatsAppBlast";
import { toast } from "react-hot-toast";

export default function QuotasPage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const sendBulkMessage = useWhatsAppBulkBlast();

  const page = parseInt(searchParams.get("page") || "1", 10);
  const limit = parseInt(searchParams.get("limit") || "10", 10);
  const [searchQuery, setSearchQuery] = useState("");

  const { data: quotas, isLoading } = useQuotas({
    page,
    limit,
    search: searchQuery,
  });
  const quotasData = quotas?.data?.quotas || [];
  const pagination = quotas?.data?.pagination;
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
      router.replace(`/construction/quotas?${params.toString()}`);
    },
    [searchParams, router]
  );

  const columns: Column[] = [
    {
      id: "fullName",
      label: "Client Name",
      minWidth: 200,
      format: (value: string, row: any) => (
        <Box sx={{ display: "flex", alignItems: "center" }}>
          <Avatar
            sx={{
              bgcolor: "primary.main",
              width: 30,
              height: 30,
              mr: 2,
            }}
          >
            <Typography
              variant="subtitle2"
              fontWeight={500}
              sx={{ fontSize: 14 }}
            >
              {value.charAt(0)}
            </Typography>
          </Avatar>
          <Typography variant="subtitle2" fontWeight={500}>
            {value}
          </Typography>
        </Box>
      ),
    },
    {
      id: "email",
      label: "Email Address",
      format: (value: string, row: any) => value,
    },
    {
      id: "phoneNumber",
      label: "Mobile Number",
      minWidth: 150,
      format: (value: string, row: any) => value,
    },

    {
      id: "location",
      label: "Project Location",
      minWidth: 200,
      format: (value: string, row: any) => value,
    },
    {
      id: "projectType",
      label: "Project Type",
      minWidth: 50,
      format: (value: string[], row: any) =>
        projectTypes[value[0] as keyof typeof projectTypes],
    },
    {
      id: "startDate",
      label: "Start Date",
      minWidth: 100,
      format: (value: string, row: any) => formatDate(value),
    },
    {
      id: "actions",
      label: "Actions",
      format: (value: any, row: any) => (
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <IconButton
            onClick={() =>
              router.push(`/construction/quotas/${row._id}/details`)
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
      ),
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

  // Sync local search state with URL params on mount only
  useEffect(() => {
    const urlSearch = searchParams.get("search") || "";
    setSearchQuery(urlSearch);
  }, []);

  // Handle search explicitly when user presses Enter or clicks search
  const handleSearch = useCallback(
    (value: string) => {
      updateURLParams({ search: value, page: 1 });
    },
    [updateURLParams]
  );

  const handleSendBlast = async (
    selectedQuotas: QuotaResponse[],
    message: string,
    attachments: File[]
  ) => {
    try {
      const result = await sendBulkMessage.mutateAsync({
        recipients: selectedQuotas.map((quota) => {
          return {
            phone: `${quota.countryCode}${quota.phoneNumber}`,
            name: quota.fullName,
          };
        }),
        message,
        category: "custom",
      });
      const { total, successful, failed, invalid } = result.data.summary;
      toast.success(
        `Blast sent successfully! ${successful} messages delivered, ${failed} failed, ${invalid} invalid numbers`
      );
    } catch (error) {
      toast.error("Failed to send blast");
    }
  };
  const [isBlastModalOpen, setIsBlastModalOpen] = useState(false);

  return (
    <Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 4,
        }}
      >
        <Box>
          <Typography variant="h4" fontWeight={600}>
            Construction Quotas
          </Typography>
          <Typography
            variant="body1"
            fontWeight={400}
            sx={{ color: "#667085", mt: 1 }}
          >
            Total Quotas:{" "}
            <span className="text-[#F88F21] font-bold">
              {pagination?.totalDocs}
            </span>
          </Typography>
        </Box>
      </Box>
      <Box
        sx={{
          display: "flex",
          justifyContent: "start",
          alignItems: "center",
          mb: 3,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
          <Box sx={{ display: "flex", alignItems: "center", width: "100%" }}>
            <Box sx={{ width: "60%", mr: 2 }}>
              <SearchInput
                value={searchQuery}
                onChange={setSearchQuery}
                onSearch={handleSearch}
                placeholder="Search Quotas..."
                className="w-full md:w-auto"
              />
            </Box>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "flex-end",
            width: "100%",
          }}
        >
          <Button
            variant="secondary"
            color="primary"
            sx={{
              padding: "10px 16px",
              borderRadius: "10px",
              width: "150px",
              gap: 1,
              display: "flex",
              backgroundColor: "#003DFE",
            }}
            onClick={() => setIsBlastModalOpen(true)}
          >
            <Typography
              variant="body1"
              fontWeight={500}
              sx={{ cursor: "pointer" }}
            >
              Blast
            </Typography>
          </Button>
        </Box>
      </Box>

      <Box sx={{ mt: 1 }}>
        {isLoading ? (
          <Skeleton variant="rectangular" height={500} />
        ) : (
          <DataTable
            columns={columns}
            data={quotasData}
            onViewItem={() => {}}
            withActions={false}
            selectable={false}
            pagination={pagination}
            onPageChange={handlePageChange}
            onRowsPerPageChange={handleRowsPerPageChange}
          />
        )}
      </Box>

      <BlastModal
        open={isBlastModalOpen}
        onClose={() => setIsBlastModalOpen(false)}
        quotas={quotasData}
        handleSendBlast={handleSendBlast}
      />
    </Box>
  );
}
