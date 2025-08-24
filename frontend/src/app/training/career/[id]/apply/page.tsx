"use client";

import { useParams } from "next/navigation";
import { TextField } from "@/components/ui/TextField";
import { Button } from "@/components/ui/Button";
import FileUpload from "@/components/ui/FileUpload";
import Select from "@/components/ui/Select";
import { Formik, Form, FormikHelpers } from "formik";
import * as Yup from "yup";
import { DotFilledIcon } from "@radix-ui/react-icons";
import { useJob } from "@/hooks/useJob";
import Loading from "@/components/ui/Loading";
import { useRouter } from "next/navigation";
import { ApplyJob } from "@/types/job.types";
import { toast } from "react-hot-toast";

const JobDetailsPage = () => {
  const { id } = useParams();
  const { useGetJobById } = useJob();
  const { useApplyJob } = useJob();
  const applyJob = useApplyJob();
  const { data: jobData, isLoading, isError } = useGetJobById(id as string);
  const job = jobData?.data.job;
  const router = useRouter();
  if (!isLoading && !job && isError) return router.push("/training/career");

  const initialValues: ApplyJob = {
    full_name: "",
    email: "",
    phone: "",
    job: "",
    cv: "",
  };

  const validationSchema = Yup.object({
    full_name: Yup.string().required("Full name is required"),
    email: Yup.string().email("Invalid email").required("Email is required"),
    phone: Yup.string().required("Mobile number is required"),
    job: Yup.string().required("Please select a job"),
    cv: Yup.mixed().required("Please upload your CV or resume"),
  });

  const handleSubmit = (
    values: ApplyJob,
    { resetForm }: FormikHelpers<ApplyJob>
  ) => {
    try {
      applyJob.mutate({ id: id as string, data: values });
      toast.success("Job applied successfully");
      resetForm();
      router.push("/training/career");
    } catch (error) {
      toast.error("Failed to apply for job");
    }
  };

  return (
    <>
      <section className="career_hero_section">
        <div className="section-width flex flex-col justify-center h-full">
          <h2 className="text-4xl font-medium">Career</h2>
        </div>
      </section>
      {isLoading && <Loading />}
      {!isLoading && !isError && job && (
        <section className="section-width py-10 flex flex-col gap-10">
          <div className="flex flex-col gap-4">
            <div className="flex  gap-4 flex-col">
              <h2 className="heading-text text-3xl text-black uppercase">
                {job?.title}
              </h2>
              <p className="paragraph-text text-black-80 text-base font-medium leading-7">
                {job?.description}
              </p>
            </div>
          </div>
          <div className="flex flex-col lg:flex-row justify-between gap-20">
            <div className="flex flex-col flex-1 gap-4">
              <h2 className="heading-text text-2xl text-black uppercase">
                Job Requirements
              </h2>

              <div className="paragraph-text text-black-80 font-medium leading-7 prose_course text-sm">
                <div
                  dangerouslySetInnerHTML={{
                    __html: job?.job_requirements || "",
                  }}
                />
              </div>
            </div>
            <div className="flex flex-col gap-4 flex-1">
              <Formik
                initialValues={initialValues}
                validationSchema={validationSchema}
                enableReinitialize
                onSubmit={handleSubmit}
              >
                {({ setFieldValue, values, errors, touched, isSubmitting }) => (
                  <Form className="flex flex-col gap-6 w-full max-w-xl mx-auto">
                    <TextField
                      label=""
                      name="full_name"
                      placeholder="Enter your full name"
                    />
                    <TextField
                      label=""
                      name="email"
                      placeholder="Enter your email"
                    />
                    <TextField
                      label=""
                      name="phone"
                      placeholder="Enter your mobile number"
                    />
                    <Select
                      name="job"
                      value={values.job}
                      onChange={(val) => setFieldValue("job", val)}
                      options={job ? [job.title] : []}
                      placeholder="Choose a job"
                      error={!!(touched.job && errors.job)}
                    />
                    <div className="bg-white border border-gray-200 rounded-xl p-6 min-h-[120px] flex flex-col justify-center">
                      <FileUpload
                        name="cv"
                        onFileChange={(file) => setFieldValue("cv", file)}
                        error={touched.cv && errors.cv ? errors.cv : undefined}
                        label="Upload Your CV or Resume file"
                      />
                    </div>
                    <Button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-fit text-base font-medium rounded-full mt-4 flex gap-3 py-3"
                    >
                      APPLY NOW
                      <DotFilledIcon
                        className="w-5 h-5"
                        fill="white"
                        string="#fff"
                      />
                    </Button>
                  </Form>
                )}
              </Formik>
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default JobDetailsPage;
