import { useMutation, useQuery, UseQueryResult } from "@tanstack/react-query";
import { ApplyJob, JobResponse } from "@/types/job.types";
import { jobService } from "@/service/job.service";

export function useJob() {
  const useGetJobById = (id: string) => {
    return useQuery({
      queryKey: ["job", id],
      queryFn: () => jobService.getJobById(id),
      enabled: !!id,
    });
  };

  const useGetJobs = () => {
    return useQuery({
      queryKey: ["jobs"],
      queryFn: () => jobService.getJobs(),
    });
  };

  const useApplyJob = () => {
    return useMutation({
      mutationFn: async ({ id, data }: { id: string; data: ApplyJob }) => {
        if (data.cv instanceof File) {
          const response = await jobService.uploadFile(data.cv);
          data.cv = response.data.cv;
        }
        return jobService.applyJob(id, data);
      },
    });
  };

  return { useGetJobById, useGetJobs, useApplyJob };
}
