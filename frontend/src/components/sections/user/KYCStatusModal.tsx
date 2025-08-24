import { ClockIcon, WarningIcon } from "@/assets/icons";
import { Button } from "@/components/ui/Button";
import { Cross2Icon } from "@radix-ui/react-icons";

type KYCStatus = "not_verified" | "pending" | "rejected";
type ButtonVariant =
  | "link"
  | "default"
  | "secondary"
  | "outline"
  | "transparent"
  | "ghost";

interface KYCStatusModalProps {
  status: KYCStatus;
  onClose: () => void;
  onAction: () => void;
}

const KYCStatusModal = ({ status, onClose, onAction }: KYCStatusModalProps) => {
  const getModalContent = () => {
    switch (status) {
      case "not_verified":
        return {
          icon: <WarningIcon className="w-12 h-12" stroke="#ffc861" />,
          title: "KYC Verification Required",
          description:
            "You need to complete your KYC verification before enrolling in any courses. This helps us ensure a secure learning environment for all students.",
          actionText: "Complete KYC",
          actionVariant: "default" as ButtonVariant,
        };
      case "pending":
        return {
          icon: <ClockIcon className="w-12 h-12" stroke="#1a446c" />,
          title: "KYC Verification Pending",
          description:
            "Your KYC verification is currently under review. We'll notify you once the verification process is complete.",
          actionText: "View Status",
          actionVariant: "secondary" as ButtonVariant,
        };
      case "rejected":
        return {
          icon: <Cross2Icon className="w-12 h-12" stroke="#ffc861" />,
          title: "KYC Verification Rejected",
          description:
            "Your KYC verification has been rejected. Please review and update your documents before submitting again.",
          actionText: "Update KYC",
          actionVariant: "secondary" as ButtonVariant,
        };
      default:
        return null;
    }
  };

  const content = getModalContent();
  if (!content) return null;

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4">
        <div className="flex flex-col items-center text-center">
          {content.icon}
          <h3 className="text-xl font-bold mb-2 mt-4">{content.title}</h3>
          <p className="text-gray-600 mb-6">{content.description}</p>
          <div className="flex gap-4">
            <Button variant="outline" onClick={onClose} className="px-6">
              Close
            </Button>
            <Button
              variant={content.actionVariant}
              onClick={onAction}
              className="px-6"
            >
              {content.actionText}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default KYCStatusModal;
