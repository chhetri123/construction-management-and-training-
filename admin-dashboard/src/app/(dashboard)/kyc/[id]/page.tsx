"use client";
import React, { useState } from "react";
import {
  Box,
  Paper,
  Typography,
  Chip,
  IconButton,
  Divider,
  CircularProgress,
  Button,
} from "@mui/material";
import EditIcon from "@mui/icons-material/Edit";
import FilesCard from "@/components/students/FilesCard";

import { Avatar } from "@/components/ui/Avatar";

import { useKycUserById, useKycVerification } from "@/hooks/useUsers";
import { useParams, useRouter } from "next/navigation";
import { formatDate, getImageUrl } from "@/lib/utils";
import { toast } from "react-hot-toast";
import KYCApprovalDialog from "@/components/kyc/KYCApprovalDialog";

export default function KYCView() {
  const { id } = useParams();
  const router = useRouter();
  const { data, isLoading } = useKycUserById(id as string);
  const { mutateAsync: kycVerification, isPending } = useKycVerification();
  const [open, setOpen] = useState(false);

  if (isLoading)
    return (
      <div className="flex justify-center items-center h-screen">
        <CircularProgress />
      </div>
    );
  if (!data)
    return (
      <div className="flex justify-center items-center h-screen">
        <Typography variant="h6">No data found</Typography>
      </div>
    );

  const kyc = data.data;

  const requiredFiles: { name: string; url: string }[] = [];
  const additionalFiles: { name: string; url: string }[] = [];
  let generalInfo = {};
  let addressInfo: {
    currentAddress?: {
      room: string;
      flat: string;
      block: string;
      building: string;
      street: string;
      streetAddress: string;
      district: string;
      territory: string;
      state: string;
      country: string;
    };
    permanentAddress?: {
      room: string;
      flat: string;
      block: string;
      building: string;
      street: string;
      streetAddress: string;
      district: string;
      territory: string;
      state: string;
      country: string;
    };
  } = {};
  if (kyc) {
    generalInfo = {
      "Date of Birth": formatDate(kyc.birth_date),
      "Birth Place": kyc.birth_place,
      Gender: kyc.gender,
      Nationality: kyc.nationality || "N/A",
      "Residential Status": kyc.residential_status,
      "Phone Number": `${kyc.phone_code || ""}${kyc.phone_no}`.trim(),
      "Emergency Contact": kyc.emergency_no || "N/A",
      "Home Number": kyc.home_no || "N/A",
      "Hong Kong ID": kyc.hongkong_id || "N/A",
      "Passport Number": kyc.passport_number || "N/A",
    };

    // Format address details into structured format
    const formatAddressDetails = (address: any) => {
      return {
        room: address.room || "N/A",
        flat: address.flat || "N/A",
        block: address.block || "N/A",
        building: address.building_name || "N/A",
        street: address.street_name || "N/A",
        streetAddress: address.street_address || "N/A",
        district: address.district || "N/A",
        territory: address.territory || "N/A",
        state: address.state || "N/A",
        country: address.country || "N/A",
      };
    };

    addressInfo = {
      currentAddress: formatAddressDetails(kyc.current_address),
      permanentAddress: formatAddressDetails(kyc.permanent_address),
    };

    // Required documents
    if (kyc.passport_doc) {
      requiredFiles.push({
        name: "Passport Document",
        url: kyc.passport_doc,
      });
    }
    if (kyc.proof_address_doc) {
      requiredFiles.push({
        name: "Address Proof",
        url: kyc.proof_address_doc,
      });
    }
    if (kyc.passport_profile) {
      requiredFiles.push({
        name: "Profile Photo",
        url: kyc.passport_profile,
      });
    }

    // Additional documents
    if (kyc.additional_documents && kyc.additional_documents.length > 0) {
      kyc.additional_documents.forEach((doc, index) => {
        if (doc?.doc_url) {
          additionalFiles.push({
            name:
              doc.doc_url.split("/").pop() ||
              `Additional Document ${index + 1}`,
            url: doc.doc_url,
          });
        }
      });
    }
  }

  // Combine all files for compatibility
  const files = [...requiredFiles, ...additionalFiles];

  const handleReject = async () => {
    try {
      await kycVerification({ id: id as string, status: "rejected" });
      toast.success("Verification rejected successfully!");
      router.push("/kyc");
    } catch (error) {
      console.log(error);
    }
  };

  const handleApprove = async () => {
    try {
      await kycVerification({ id: id as string, status: "verified" });
      setOpen(false);
      toast.success("Verification approved successfully!");
      router.push("/kyc");
    } catch (error) {
      console.log(error);
    }
  };
  return (
    <>
      <Box
        sx={{
          bgcolor: "background.default",
          minHeight: "100vh",
          p: 1,
          maxWidth: 900,
          gap: 3,
          flexDirection: "column",
        }}
      >
        <Box sx={{ display: "flex", gap: 3, mb: 3 }}>
          <Typography variant="h2" fontWeight={600} color="text.primary">
            Verification Details
          </Typography>
        </Box>

        <Box sx={{ display: "flex", gap: 3, mb: 3 }}>
          <Paper
            sx={{
              flex: 1,
              bgcolor: "background.paper",
              p: 4,
              display: "flex",
              flexDirection: "row",
              justifyContent: "start",
              alignItems: "start",
              borderRadius: "16px",
              gap: 4,
            }}
          >
            <Box>
              <Avatar
                imageUrl={getImageUrl(kyc?.passport_profile || "")}
                name={kyc.legal_name}
              />

              <Chip
                label={kyc.status}
                sx={{
                  bgcolor: kyc.status !== "rejected" ? "#F88F21" : "#F88F21",
                  color: "#fff",
                  fontWeight: 500,
                  fontSize: 15,
                  textTransform: "capitalize",
                  width: "fit-content",
                  mt: "-28px",
                  ml: "25px",
                }}
              />
            </Box>
            <Box
              sx={{
                mt: "15px",
                display: "flex",
                flexDirection: "column",
                alignItems: "start",
                justifyContent: "start",
              }}
            >
              <Typography
                variant="h5"
                fontWeight={600}
                color="text.primary"
                sx={{ mb: 0.5 }}
                align="center"
              >
                {kyc.legal_name}
              </Typography>
              <Typography color="text.secondary" align="center">
                {kyc.current_address.street_address}
              </Typography>
              <Typography color="text.secondary" align="center">
                {kyc.phone_no}
              </Typography>
              <Typography color="text.secondary" align="center">
                {kyc.user.email}
              </Typography>
            </Box>
          </Paper>
        </Box>
        <Paper
          sx={{
            bgcolor: "background.paper",
            p: 4,
            borderRadius: "16px",
            mt: 1,
            mb: 3,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <Typography variant="h6" fontWeight={600} color="text.primary">
              General Information
            </Typography>
            <Box flex={1} />
            <IconButton size="small" sx={{ color: "#fff" }}>
              <EditIcon fontSize="small" />
            </IconButton>
          </Box>
          <Divider sx={{ mb: 3, borderColor: "#232B36" }} />

          {Object.entries(generalInfo).length > 0 && (
            <Box
              sx={{
                display: "grid",
                gridTemplateColumns: {
                  xs: "1fr",
                },
                gap: 1,
              }}
            >
              {Object.entries(generalInfo).map(([label, value]) => (
                <Box
                  key={label}
                  sx={{
                    mb: 2,
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                  }}
                >
                  <Typography sx={{ minWidth: 300 }}>{label}</Typography>
                  <Typography sx={{ color: "text.secondary" }}>
                    {value as string}
                  </Typography>
                </Box>
              ))}
            </Box>
          )}
        </Paper>

        <Paper
          sx={{
            bgcolor: "background.paper",
            p: 4,
            borderRadius: "16px",
            mt: 1,
            mb: 3,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
            <Typography variant="h6" fontWeight={600} color="text.primary">
              Address Information
            </Typography>
            <Box flex={1} />
            <IconButton size="small" sx={{ color: "#fff" }}>
              <EditIcon fontSize="small" />
            </IconButton>
          </Box>
          <Divider sx={{ mb: 3, borderColor: "#232B36" }} />

          {/* Current Address */}
          {addressInfo.currentAddress && (
            <Box sx={{ mb: 4 }}>
              <Typography
                variant="subtitle1"
                fontWeight={600}
                color="text.primary"
                sx={{ mb: 2 }}
              >
                Current Address
              </Typography>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "1fr 1fr",
                    md: "1fr 1fr 1fr",
                  },
                  gap: 2,
                }}
              >
                <Box>
                  <Typography variant="body2">Room</Typography>
                  <Typography color="text.secondary">
                    {addressInfo.currentAddress.room}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2">Flat</Typography>
                  <Typography color="text.secondary">
                    {addressInfo.currentAddress.flat}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2">Block</Typography>
                  <Typography color="text.secondary">
                    {addressInfo.currentAddress.block}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2">Building</Typography>
                  <Typography color="text.secondary">
                    {addressInfo.currentAddress.building}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2">Street</Typography>
                  <Typography color="text.secondary">
                    {addressInfo.currentAddress.street}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2">District</Typography>
                  <Typography color="text.secondary">
                    {addressInfo.currentAddress.district}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2">Territory</Typography>
                  <Typography color="text.secondary">
                    {addressInfo.currentAddress.territory}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2">State</Typography>
                  <Typography color="text.secondary">
                    {addressInfo.currentAddress.state}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2">Country</Typography>
                  <Typography color="text.secondary">
                    {addressInfo.currentAddress.country}
                  </Typography>
                </Box>
              </Box>
            </Box>
          )}

          {/* Permanent Address */}
          {addressInfo.permanentAddress && (
            <Box>
              <Typography
                variant="subtitle1"
                fontWeight={600}
                color="text.primary"
                sx={{ mb: 2 }}
              >
                Permanent Address
              </Typography>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "1fr 1fr",
                    md: "1fr 1fr 1fr",
                  },
                  gap: 2,
                }}
              >
                <Box>
                  <Typography variant="body2">Room</Typography>
                  <Typography color="text.secondary">
                    {addressInfo.permanentAddress.room}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2">Flat</Typography>
                  <Typography color="text.secondary">
                    {addressInfo.permanentAddress.flat}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2">Block</Typography>
                  <Typography color="text.secondary">
                    {addressInfo.permanentAddress.block}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2">Building</Typography>
                  <Typography color="text.secondary">
                    {addressInfo.permanentAddress.building}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2">Street</Typography>
                  <Typography color="text.secondary">
                    {addressInfo.permanentAddress.street}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2">District</Typography>
                  <Typography color="text.secondary">
                    {addressInfo.permanentAddress.district}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2">Territory</Typography>
                  <Typography color="text.secondary">
                    {addressInfo.permanentAddress.territory}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2">State</Typography>
                  <Typography color="text.secondary">
                    {addressInfo.permanentAddress.state}
                  </Typography>
                </Box>
                <Box>
                  <Typography variant="body2">Country</Typography>
                  <Typography color="text.secondary">
                    {addressInfo.permanentAddress.country}
                  </Typography>
                </Box>
              </Box>
            </Box>
          )}
        </Paper>

        {/* Required Documents */}
        {requiredFiles.length > 0 && (
          <Box sx={{ display: "flex", gap: 3, mb: 3 }}>
            <Box sx={{ flex: 1 }}>
              <FilesCard files={requiredFiles} title="Required Documents" />
            </Box>
          </Box>
        )}

        {/* Additional Documents */}
        {additionalFiles.length > 0 && (
          <Box sx={{ display: "flex", gap: 3, mb: 3 }}>
            <Box sx={{ flex: 1 }}>
              <FilesCard
                files={additionalFiles}
                title={`Additional Documents (${additionalFiles.length})`}
              />
            </Box>
          </Box>
        )}

        {/* Show message if no documents */}
        {requiredFiles.length === 0 && additionalFiles.length === 0 && (
          <Box sx={{ display: "flex", gap: 3, mb: 3 }}>
            <Paper
              sx={{
                flex: 1,
                bgcolor: "background.paper",
                p: 4,
                borderRadius: "16px",
                textAlign: "center",
              }}
            >
              <Typography color="text.secondary">
                No documents uploaded
              </Typography>
            </Paper>
          </Box>
        )}
        <Box
          sx={{
            display: "flex",
            gap: 2,
            justifyContent: "flex-start",
            mt: 3,
          }}
        >
          <Button
            variant="contained"
            onClick={() => setOpen(true)}
            disabled={kyc.status === "verified"}
            sx={{
              textTransform: "none",
              px: 4,
              py: 1,
              borderRadius: "10px",
              bgcolor: "primary.main",
              color: "#fff",
              "&:disabled": {
                bgcolor: "primary.main",
                color: "#fff",
              },
            }}
          >
            Approve
          </Button>
          <Button
            variant="outlined"
            onClick={() => handleReject()}
            sx={{
              textTransform: "none",
              px: 4,
              py: 1,
              borderRadius: "10px",
            }}
          >
            Reject
          </Button>
        </Box>
      </Box>

      <KYCApprovalDialog
        open={open}
        onClose={() => setOpen(false)}
        onApprove={handleApprove}
      />
    </>
  );
}
