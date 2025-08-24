"use client";

import { Button } from "@/components/ui/Button";
import Image from "next/image";
import { cn, getImageUrl } from "@/lib/utils";
import { ClockIcon, WarningIcon } from "@/assets/icons";
import { useState, useEffect } from "react";
import { useUser } from "@/hooks/useUser";
import ProfileDetails from "@/components/sections/user/ProfileDetails";
import { CheckIcon } from "@radix-ui/react-icons";
import { formatDate } from "@/lib/utils";
import { useRouter } from "next/navigation";
import KYCStatusModal from "@/components/sections/user/KYCStatusModal";

type KYCStatus = "not_verified" | "pending" | "rejected";

const profileTabs = [
  {
    label: "Personal Information",
    tab: "personal-information",
  },
  {
    label: "Residency Information",
    tab: "residency-information",
  },
  {
    label: "Contact Information",
    tab: "contact-information",
  },
  {
    label: "Documents",
    tab: "documents",
  },
];

export default function ProfilePage() {
  const router = useRouter();
  const { useGetUserProfile } = useUser();

  const [showKYCModal, setShowKYCModal] = useState(false);

  const { data, isLoading } = useGetUserProfile();
  const userData = data?.data.user;

  useEffect(() => {
    if (
      (userData?.kyc?.status === "rejected" || !userData?.kyc_verified) &&
      !userData?.kyc_verified &&
      !isLoading
    ) {
      setShowKYCModal(true);
    }
  }, [userData]);

  const handleKYCModalAction = () => {
    router.push("/training/kyc");
    setShowKYCModal(false);
  };

  const [activeTab, setActiveTab] = useState("personal-information");

  const user = {
    profileImage: userData?.profile_url || "/profile.jpg",
    personalDetails: [
      {
        label: "Full Name",
        value: `${userData?.first_name} ${userData?.last_name}`,
      },
      {
        label: "Date of Birth",
        value: formatDate(userData?.kyc?.birth_date || ""),
      },
      {
        label: "Birth Place",
        value: userData?.kyc?.birth_place || "Not provided",
      },
      {
        label: "Gender",
        value: userData?.kyc?.gender || "Not provided",
      },
      {
        label: "Nationality",
        value: userData?.kyc?.nationality || "Not provided",
      },
      {
        label: "Marital Status",
        value: userData?.kyc?.marital_status || "Not provided",
      },
    ],

    residencyDetails: [
      {
        label: "Residency Status",
        value: userData?.kyc?.residential_status || "Not provided",
      },
      {
        label: "HK ID Number",
        value: userData?.kyc?.hongkong_id || "Not provided",
      },
      {
        label: "Current Address",
        value: `${userData?.kyc?.current_address.street_address}, ${userData?.kyc?.current_address.state}, ${userData?.kyc?.current_address.country}`,
      },
      {
        label: "Passport Number",
        value: userData?.kyc?.passport_number || "Not provided",
      },
      {
        label: "Permanent Address",
        value: `${userData?.kyc?.permanent_address.street_address}, ${userData?.kyc?.permanent_address.state}, ${userData?.kyc?.permanent_address.country}`,
      },
    ],
    contactDetails: [
      {
        label: "Email",
        value: userData?.email || "Not provided",
      },
      {
        label: "Phone Number",
        value: userData?.kyc?.phone_no || "Not provided",
      },
      {
        label: "Emergency Contact Number",
        value: userData?.kyc?.emergency_no || "Not provided",
      },
      {
        label: "Home Phone Number",
        value: userData?.kyc?.home_no || "Not provided",
      },
    ],
    documents: [
      {
        label: "Proof of Address",
        url: userData?.kyc?.proof_address_doc,
      },
      {
        label: "Passport",
        url: userData?.kyc?.passport_doc,
      },

      ...(userData?.kyc?.additional_documents?.map(
        (doc: any, index: number) => ({
          label: `Image ${index + 1}`,
          url: doc?.doc_url || " ",
        })
      ) || []),
    ],
  };
  return (
    <>
      {showKYCModal && (
        <KYCStatusModal
          status={
            !userData?.kyc?.status
              ? "not_verified"
              : (userData?.kyc?.status as KYCStatus)
          }
          onClose={() => setShowKYCModal(false)}
          onAction={handleKYCModalAction}
        />
      )}
      <div className="flex flex-1 flex-col">
        <div className="flex items-center md:flex-row flex-col gap-4 xl:gap-10 pb-8 border-b border-black-20 lg:pl-8">
          <div className="flex gap-6 items-center">
            <div className="xl:w-28 xl:h-28 w-20 h-20 rounded-full bg-gray-100 overflow-hidden flex items-center justify-center">
              <Image
                src={
                  getImageUrl(
                    userData?.profile_url ||
                      userData?.kyc?.passport_profile ||
                      "/image.png"
                  ) || "/image.png"
                }
                alt="profile"
                width={200}
                height={200}
              />
            </div>

            <div className="flex flex-1 flex-col xl:gap-6 gap-2 max-w-[250px]">
              <Button
                variant="outline"
                className="py-2 px-3 rounded-lg bg-white border-black-20 w-fit text-sm font-medium"
              >
                Upload Photo
              </Button>
              <p className="xl:text-sm text-xs text-black-60 font-medium">
                At least 800x800 px recommended JPG or PNG is allowed
              </p>
            </div>
          </div>

          {userData?.kyc_verified ? (
            <Button
              variant="secondary"
              className="rounded-full py-2 px-4 bg-green-500 text-white text-sm font-normal"
            >
              <CheckIcon className="mr-2" />
              KYC Verified
            </Button>
          ) : userData?.kyc?.status === "pending" ? (
            <Button
              variant="secondary"
              className="rounded-full py-2 px-4 bg-yellow-500 text-black-80 text-sm font-normal"
              onClick={() => {
                router.push("/training/kyc");
              }}
            >
              <ClockIcon className="mr-2" />
              KYC Pending
            </Button>
          ) : (
            <Button
              variant="secondary"
              className="rounded-full py-2 px-4 text-white text-sm font-normal"
              onClick={() => {
                router.push("/training/kyc");
              }}
            >
              <WarningIcon className="mr-2" />
              Not Verified KYC
            </Button>
          )}
        </div>

        {/* Profile Navigation */}
        <div className="flex gap-2 py-5 lg:pl-8 w-full overflow-x-auto">
          {profileTabs.map((tab) => (
            <Button
              key={tab.tab}
              variant={activeTab === tab.tab ? "secondary" : "outline"}
              onClick={() => setActiveTab(tab.tab)}
              className={cn(
                "xl:px-6 xl:py-3 px-6 py-2 rounded-full text-sm font-bold transition-colors",
                activeTab !== tab.tab ? "border border-[#BCBCBC]" : "bg-yellow"
              )}
            >
              {tab.label}
            </Button>
          ))}
        </div>

        <div className="lg:pl-8">
          {!userData?.kyc_verified || !userData?.kyc ? (
            <div className="bg-white rounded-lg p-8 max-w-2xl">
              <div className="flex flex-col items-center justify-center text-center">
                <WarningIcon className="w-12 h-12 text-yellow-500 mb-4" />
                <h3 className="text-xl font-bold mb-2">No Information Found</h3>
                <p className="text-gray-500">
                  Please complete your KYC verification to view your profile
                  details.
                </p>
              </div>
            </div>
          ) : (
            <ProfileDetails activeTab={activeTab} data={user} />
          )}
        </div>
      </div>
    </>
  );
}
