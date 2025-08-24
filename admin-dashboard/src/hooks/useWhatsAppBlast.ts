import { quotaService } from "@/service/quota.service";
import { useMutation } from "@tanstack/react-query";

export const useWhatsAppBulkBlast = () => {
  return useMutation({
    mutationFn: (data: {
      recipients: { phone: string; name: string }[];
      message: string;
      category: string;
    }) => quotaService.sendBlast(data.recipients, data.message, data.category),
  });
};

export const useWhatsAppSingleBlast = () => {
  return useMutation({
    mutationFn: (data: {
      phone: string;
      message: string;
      category: string;
      name: string;
    }) =>
      quotaService.sendSingleBlast(
        data.phone,
        data.message,
        data.category,
        data.name
      ),
  });
};
