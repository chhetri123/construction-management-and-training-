"use client";

import { Avatar, Box, Tab, Tabs } from "@mui/material";

import Button from "@/components/ui/Button";
import { Typography } from "@mui/material";
import { useParams } from "next/navigation";

import EmailOutlinedIcon from "@mui/icons-material/EmailOutlined";
import LocalPhoneOutlinedIcon from "@mui/icons-material/LocalPhoneOutlined";
import { useState } from "react";
import QuotaDetails from "@/components/construction/QuotaDetails";
import { useQuota } from "@/hooks";
import { QuotaResponse } from "@/types/quota.types";
import FilesCard from "@/components/students/FilesCard";
import BlastModal from "@/components/construction/BlastModal";
import { useWhatsAppSingleBlast } from "@/hooks/useWhatsAppBlast";
import { toast } from "react-hot-toast";

export default function QuotaDetailsPage() {
  const { id } = useParams();
  const [tabValue, setTabValue] = useState(0);
  const [isBlastModalOpen, setIsBlastModalOpen] = useState(false);
  const { data: quotaData, isLoading, isError } = useQuota(id as string);
  const sendBulkMessage = useWhatsAppSingleBlast();

  if (isLoading) return <div>Loading...</div>;
  if (isError) return <div>Error</div>;
  const quota = quotaData?.data;

  const handleTabChange = (event: React.SyntheticEvent, newValue: number) => {
    setTabValue(newValue);
  };

  const handleSendBlast = async (
    selectedQuotas: QuotaResponse[],
    message: string,
    attachments: File[]
  ) => {
    try {
      const result = await sendBulkMessage.mutateAsync({
        phone: `${quota?.countryCode}${quota?.phoneNumber}`,
        name: quota?.fullName || "",
        message,
        category: "custom",
      });
      toast.success(result.message);
      setIsBlastModalOpen(false);
    } catch (error) {
      toast.error("Failed to send message");
    }
  };

  return (
    <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
      <Typography variant="h4" fontWeight={600}>
        Quota Details
      </Typography>
      <Box
        sx={{
          display: "flex",
          flexDirection: "column",
          width: "100%",
          backgroundColor: "#121B24",
          borderRadius: "10px",
          p: 2,
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 2,
            p: 2,
          }}
        >
          <Avatar
            sx={{
              width: 70,
              height: 70,
              border: "2px solid #E8922B",
            }}
          >
            <Typography variant="h2" fontWeight={600} sx={{ color: "#E8922B" }}>
              {quota?.companyName?.charAt(0)}
            </Typography>
          </Avatar>

          {/* Content */}
          <Box sx={{ display: "flex", flexDirection: "column" }}>
            <Typography
              variant="h4"
              component="h4"
              sx={{ fontWeight: 500, color: "text.primary" }}
            >
              {quota?.companyName}
            </Typography>

            <Typography
              variant="h6"
              component="p"
              sx={{ fontWeight: 400, color: "text.secondary", fontSize: 12 }}
            >
              Provides Construction related Works
            </Typography>
          </Box>
        </Box>

        <Box
          sx={{
            display: "flex",
            justifyContent: "space-between",
            flexDirection: "row",
            alignItems: "center",
            gap: 8,
            p: 2,
          }}
        >
          <Box sx={{ display: "flex", flexDirection: "row", gap: 8 }}>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <LocalPhoneOutlinedIcon sx={{ fontSize: 20, color: "#E8922B" }} />
              <Typography variant="body1" fontWeight={300}>
                {quota?.companyPhone}
              </Typography>
            </Box>
            <Box sx={{ display: "flex", flexDirection: "row", gap: 1 }}>
              <EmailOutlinedIcon sx={{ fontSize: 20, color: "#E8922B" }} />
              <Typography variant="body1" fontWeight={300} sx={{ mt: "-2px" }}>
                {quota?.companyEmail}
              </Typography>
            </Box>
          </Box>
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
      <Box>
        <Tabs value={tabValue} onChange={handleTabChange}>
          <Tab
            label={
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 1,
                  width: "fit-content",
                }}
              >
                General Info
              </Box>
            }
          />
          <Tab label="Documents" />
        </Tabs>
        {/*   */}
      </Box>

      {tabValue === 0 && <QuotaDetails data={quota as QuotaResponse} />}

      {tabValue === 1 && (
        <Box sx={{ width: "40%" }}>
          <FilesCard
            files={
              quota?.documents.map((doc, index) => ({
                name: `Document ${index + 1}`,
                url: doc,
              })) || []
            }
          />
        </Box>
      )}

      {/* Add BlastModal */}
      {quota && (
        <BlastModal
          open={isBlastModalOpen}
          onClose={() => setIsBlastModalOpen(false)}
          quotas={[quota]}
          handleSendBlast={handleSendBlast}
          singleRecipientMode
          recipientInfo={{
            name: quota.fullName,
            phone: `${quota.countryCode}${quota.phoneNumber}`,
            company: quota.companyName,
          }}
        />
      )}
    </Box>
  );
}
