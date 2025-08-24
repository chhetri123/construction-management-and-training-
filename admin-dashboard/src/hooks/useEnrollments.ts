import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { EnrollmentService } from "@/service/enrollment.service";
import { EnrollmentQueryParams } from "@/types/student.types";
import toast from "react-hot-toast";

export const enrollmentKeys = {
  all: ["enrollments"] as const,
  lists: () => [...enrollmentKeys.all, "list"] as const,
  list: (params?: EnrollmentQueryParams) =>
    [...enrollmentKeys.lists(), params] as const,
  details: () => [...enrollmentKeys.all, "detail"] as const,
  detail: (id: string | number) => [...enrollmentKeys.details(), id] as const,
};

export const useEnrollments = (params?: EnrollmentQueryParams) => {
  return useQuery({
    queryKey: enrollmentKeys.list(params),
    queryFn: () => EnrollmentService.getEnrollments(params),
  });
};

export const useEnrollmentById = (id: string | number) => {
  return useQuery({
    queryKey: enrollmentKeys.detail(id),
    queryFn: () => EnrollmentService.getEnrollmentById(id),
    enabled: !!id,
  });
};
