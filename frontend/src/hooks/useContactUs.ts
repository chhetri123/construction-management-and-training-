import contactUsService from "@/service/contactUsService";
import { ContactUs } from "@/types/contact.types";
import { useMutation } from "@tanstack/react-query";

const useContactUs = () => {
  return useMutation({
    mutationFn: (data: ContactUs) => contactUsService.contactUs(data),
  });
};

export default useContactUs;
