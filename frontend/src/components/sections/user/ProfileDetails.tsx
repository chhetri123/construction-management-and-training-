interface ProfileDetailsProps {
  activeTab: string;
  data: any;
}
import { getImageUrl } from "@/lib/utils";
import Image from "next/image";

const ProfileDetails = ({ activeTab, data }: ProfileDetailsProps) => {
  return (
    <>
      {activeTab === "personal-information" && (
        <div className="bg-white rounded-lg max-w-2xl">
          <h2 className="text-2xl font-bold mb-8">Personal Details</h2>
          <div className="grid md:grid-cols-2 grid-cols-1 gap-y-10">
            {data.personalDetails.map((detail: any) => (
              <div key={detail.label}>
                <p className="text-gray-500 text-sm mb-1">{detail.label}</p>
                <p className="text-black text-base font-medium">
                  {detail.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
      {activeTab === "residency-information" && (
        <div className="bg-white rounded-lg max-w-2xl">
          <h2 className="text-2xl font-bold mb-8">Residency Details</h2>
          <div className="grid md:grid-cols-2 grid-cols-1 gap-x-10 gap-y-10">
            {data.residencyDetails.map((detail: any) => (
              <div key={detail.label}>
                <p className="text-gray-500 text-sm mb-1">{detail.label}</p>
                <p className="text-black text-base font-medium">
                  {detail.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
      {activeTab === "contact-information" && (
        <div className="bg-white rounded-lg max-w-2xl">
          <h2 className="text-2xl font-bold mb-8">Contact Details</h2>
          <div className="grid md:grid-cols-2 grid-cols-1 gap-y-10">
            {data.contactDetails.map((detail: any) => (
              <div key={detail.label}>
                <p className="text-gray-500 text-sm mb-1">{detail.label}</p>
                <p className="text-black text-base font-medium">
                  {detail.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
      {activeTab === "documents" && (
        <div className="bg-white rounded-lg">
          <h2 className="text-2xl font-bold mb-8">Documents</h2>
          <div className="grid md:grid-cols-3 grid-cols-2 gap-x-3">
            {data.documents.map((detail: any) =>
              detail.url ? (
                <div key={detail.label} className="w-full h-full">
                  {detail.url.toLowerCase().endsWith(".pdf") ? (
                    <div className="border rounded-lg p-4 flex items-center justify-center bg-gray-50">
                      <a
                        href={getImageUrl(detail.url) || ""}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex flex-col items-center gap-2"
                      >
                        <svg
                          className="w-12 h-12 text-red-500"
                          fill="currentColor"
                          viewBox="0 0 20 20"
                        >
                          <path d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" />
                        </svg>
                        <span className="text-sm text-gray-600">
                          {detail.label}
                        </span>
                      </a>
                    </div>
                  ) : (
                    <Image
                      src={getImageUrl(detail.url) || ""}
                      alt={detail.label}
                      width={300}
                      height={100}
                    />
                  )}
                </div>
              ) : null
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default ProfileDetails;
