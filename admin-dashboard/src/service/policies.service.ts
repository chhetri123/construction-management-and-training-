import { Policies } from "@/types/policies.types";
import api from "./api";

export const policiesService = {
  async postPolicies(data: Policies): Promise<void> {
    const response = await api.post("/admin/policies", data);
    return response.data;
  },

  async getPolicies(): Promise<Policies> {
    const response = await api.get("/admin/policies");
    return response.data.data;
  },
};
