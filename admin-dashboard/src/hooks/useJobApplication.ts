import { useQuery } from "@tanstack/react-query";
import { jobApplicationService } from "@/service/job-application.service";
import { JobApplicationQueryParams } from "@/types/job-application.types";

export const useGetJobApplications = (page: number = 1, limit: number = 10) => {
  return useQuery({
    queryKey: ["job-applications", page, limit],
    queryFn: () => jobApplicationService.getJobApplications(page, limit),
  });
};

export const useGetAllJobApplications = (
  params?: JobApplicationQueryParams
) => {
  return useQuery({
    queryKey: ["job-applications-all", params],
    queryFn: () => jobApplicationService.getAllJobApplications(params),
  });
};
