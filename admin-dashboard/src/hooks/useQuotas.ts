import { useMutation, useQuery } from "@tanstack/react-query";
import { quotaService } from "@/service/quota.service";
import { QuotaQueryParams, QuotaResponse } from "@/types/quota.types";

export const QUOTA_KEYS = {
  all: ["quotas"] as const,
  lists: () => [...QUOTA_KEYS.all, "list"] as const,
  list: (params: QuotaQueryParams) => [...QUOTA_KEYS.lists(), params] as const,
  details: () => [...QUOTA_KEYS.all, "detail"] as const,
  detail: (id: string) => [...QUOTA_KEYS.details(), id] as const,
};

export const useQuotas = (params: QuotaQueryParams = {}) => {
  return useQuery({
    queryKey: QUOTA_KEYS.list(params),
    queryFn: () => quotaService.getQuotas(params),
  });
};

export const useQuota = (id: string) => {
  return useQuery({
    queryKey: QUOTA_KEYS.detail(id),
    queryFn: () => quotaService.getQuotaById(id),
    enabled: !!id,
  });
};
