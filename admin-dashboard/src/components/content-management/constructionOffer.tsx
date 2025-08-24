"use client";
import {
  Box,
  Button,
  Typography,
  Grid,
  Paper,
  Card,
  IconButton,
} from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import KeyboardArrowRightIcon from "@mui/icons-material/KeyboardArrowRight";
import Image from "next/image";
import Upload from "../../assets/upload.svg";
import { Formik, Form, FormikHelpers, FieldArray } from "formik";
import * as Yup from "yup";
import InputField from "../form/InputField";
import { getImageUrl } from "@/lib/utils";
import { ConstructionOfferData } from "@/types/construction-offer.types";
import { constructionOfferService } from "@/service/constructionOffer.service";
import { title } from "process";

interface ConstructionOfferProps {
  initialValues?: ConstructionOfferData | null;
  onSubmit: (formData: ConstructionOfferData) => Promise<void>;
  isEdit?: boolean;
  isLoading?: boolean;
}

const ConstructionOffer = ({
  initialValues,
  onSubmit,
  isEdit = false,
  isLoading = false,
}: ConstructionOfferProps) => {
  const defaultValues: ConstructionOfferData = {
 title:"",
    banners: [
      {
        image_name: "",
        offer_image: null,
      },
    ],
  };


  const validationSchema = Yup.object({

      title: Yup.string().required(" Title is required"),
   banners: Yup.array().of(
        Yup.object({
          image_name: Yup.string().required("Image name is required"),
          offer_image : Yup.mixed().required("Offer image is required"),
        })
      ),
      
    })
 
  const handleSubmit = async (
    values: ConstructionOfferData,
    actions: FormikHelpers<ConstructionOfferData>
  ) => {
    try {
      actions.setSubmitting(true);

      const dataToSubmit = { ...values };

    for (let i = 0; i < dataToSubmit.banners.length; i++) {
         if (dataToSubmit.banners[i].offer_image instanceof File) {
           const bannerImageUrl = await constructionOfferService.uploadFiles(
             dataToSubmit.banners[i].offer_image as File,
             "constructionOffer_image"
           );
           dataToSubmit.banners[i].offer_image = bannerImageUrl;
         }
        }

        // Submit the form data with URLs
        const submittedData = {
          title: dataToSubmit.title,
          banners: dataToSubmit.banners};
  
        await onSubmit(submittedData);

      // Reset the form after successful submission
      actions.resetForm({ values: initialValues || defaultValues  });
    } catch(err) {
      console.error("Upload error:", err);
      // Display user-friendly error
      console.error("Failed to save Offer page data. Please try again.");
    } finally {
      actions.setSubmitting(false);
    }
  }

  return (
    <Box sx={{ p: 4, backgroundColor: "#0A111A" }}>
      <Box
        sx={{
          display: "flex",
          alignItems: "center",
          mb: 4,
          justifyContent: "space-between",
        }}
      >
        <Typography variant="h4" fontWeight={600}>
          {isEdit ? "Edit Construction Offer Page " : "Add Construction Offer Page"}
        </Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="body2" onClick={() => window.history.back()}>
            Dashboard
          </Typography>
          <KeyboardArrowRightIcon />
          <Typography color="text.secondary">Construction Offer</Typography>
        </Box>
      </Box>

      <Formik
        enableReinitialize
        initialValues ={initialValues || defaultValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, setFieldValue, isSubmitting }) => (
          <Form
            style={{
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <Box sx={{ flex: 1, pr: 12 }}>
              <Typography variant="h5" mb={2} gutterBottom>
                Offer Page Construction
              </Typography>

              <InputField
                label="Title"
                name="title"
                value={values.title}
                onChange={(e) => setFieldValue("title", e.target.value)}
              />

         <FieldArray name="banners">
                         {({ push, remove }) => (
                           <>
                             {values.banners.map((banner, index) => (
                               <Paper
                                 key={index}
                                 sx={{ py: 3, mb: 3, position: "relative" }}
                               >
                                 <Typography variant="h5" sx={{ mb: 2 }} gutterBottom>
                                   Banners {index + 1}
                                 </Typography>
       
                                 <InputField
                                   name={`banners[${index}].image_name`}
                                   label="Image Name"
                                   value={banner.image_name}
                                   onChange={(e) =>
                                     setFieldValue(
                                       `banners[${index}].image_name`,
                                       e.target.value
                                     )
                                   }
                                 />
       
                                 <Box
                                   sx={{
                                     border: "2px dashed #818181",
                                     borderRadius: 1,
                                     p: 3,
                                     mb: 2,
                                     display: "flex",
                                     flexDirection: "column",
                                     alignItems: "center",
                                     justifyContent: "center",
                                     textAlign: "center",
                                     minHeight: 250,
                                   }}
                                 >
                                   {banner.offer_image ? (
                                     <Image
                                       src={
                                         typeof banner.offer_image === "string"
                                           ? getImageUrl(banner.offer_image)
                                           : URL.createObjectURL(banner.offer_image)
                                       }
                                       alt="Banner"
                                       width={500}
                                       height={450}
                                       className="object-contain"
                                     />
                                   ) : (
                                     <Image
                                       src={Upload}
                                       alt="Upload icon"
                                       width={32}
                                       height={32}
                                     />
                                   )}
                                   <Typography variant="body2">
                                     Upload Banner Image
                                   </Typography>
                                   <Button
                                     component="label"
                                     variant="outlined"
                                     sx={{
                                       mt: 2,
                                       color: "white",
                                       borderColor: "#818181",
                                       px: 4,
                                       "&:hover": {
                                         borderColor: "#818181",
                                         backgroundColor: "black",
                                       },
                                     }}
                                   >
                                     Browse
                                     <input
                                       type="file"
                                       hidden
                                       accept="image/*"
                                       onChange={(e) => {
                                         const file = e.target.files?.[0];
                                         if (file) {
                                           setFieldValue(
                                             `banners[${index}].offer_image`,
                                             file
                                           );
                                         }
                                       }}
                                     />
                                   </Button>
                                 </Box>
       
                                 {values.banners.length > 1 && (
                                   <IconButton
                                     onClick={() => remove(index)}
                                     sx={{
                                       position: "absolute",
                                       top: 0,
                                       right: 10,
                                       color: "white",
                                       "&:hover": {
                                         color: "white",
                                       },
                                     }}
                                   >
                                     <CloseIcon />
                                   </IconButton>
                                 )}
                               </Paper>
                             ))}
       
                             <Button
                               type="button"
                               variant="outlined"
                            onClick={() =>
    push({
      image_name: "",
      offer_image: null,
    })
  }
                               sx={{
                                 width: "100%",
                                 color: "white",
                                 borderColor: "#818181",
                                 border: "1px solid #818181",
                                 borderRadius: 0.5,
                                 py: 2,
                               }}
                             >
                               + Add
                             </Button>
                           </>
                         )}
                       </FieldArray>
            </Box>
            <Box sx={{ textAlign: "center" }}>
              <Button
                type="submit"
                sx={{ background: "#3F6DFF" }}
                variant="contained"
                disabled={isSubmitting || isLoading}
              >
                {isSubmitting || isLoading
                  ? isEdit
                    ? "Updating..."
                    : "Creating..."
                  : isEdit
                  ? "Update"
                  : "Save & Update"}
              </Button>
            </Box>
          </Form>
        )}
      </Formik>
    </Box>
  );
};

export default ConstructionOffer;
