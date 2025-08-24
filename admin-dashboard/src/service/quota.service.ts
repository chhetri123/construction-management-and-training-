import {
  QuotaQueryParams,
  QuotaResponse,
  GetQuotasResponse,
  QuotaDetailsResponse,
  WhatsAppBlastResponse,
} from "@/types/quota.types";
import api from "./api";

class QuotaService {
  private readonly BASE_URL = "/admin/construction/quota";

  async getQuotas(params: QuotaQueryParams = {}): Promise<GetQuotasResponse> {
    const response = await api.get(this.BASE_URL, { params });
    return response.data;
  }
  async getQuotaById(id: string): Promise<QuotaDetailsResponse> {
    const response = await api.get(`${this.BASE_URL}/${id}`);
    return response.data;
  }

  async sendBlast(
    recipients: { phone: string; name: string }[],
    message: string,
    category: string
  ): Promise<WhatsAppBlastResponse> {
    const response = await api.post("/admin/message/whatsapp/send-bulk", {
      message,
      recipients,
      category,
    });
    return response.data;
  }
  async sendSingleBlast(
    phone: string,
    message: string,
    category: string,
    name: string
  ): Promise<{ status: boolean; message: string }> {
    const response = await api.post("/admin/message/whatsapp", {
      message,
      phone,
      category,
      name,
    });
    return response.data;
  }
  // Add other quota-related methods here as needed
  // For example:
  // async createQuota(data: CreateQuotaDto)
  // async updateQuota(id: string, data: UpdateQuotaDto)
  // async deleteQuota(id: string)
}

export const quotaService = new QuotaService();
