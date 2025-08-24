import { ConstructionProjectData, ConstructionProjectDataResponse } from "@/types/construction-project.types";
import api from "./api";

export const constructionProjectService = {
  async getConstructionProjectData(): Promise<ConstructionProjectData> {
    const response = await api.get<ConstructionProjectDataResponse>("/admin/construction/project")    
    return response.data.data
  },

  async uploadFile(file: File, filedName:string): Promise<string> {
    const formData = new FormData();
    formData.append(filedName, file);
    const response = await api.post("/admin/construction/project/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data.data;
  },

  async updateProjectData(data: ConstructionProjectData): Promise<ConstructionProjectData> {
    const response = await api.post<ConstructionProjectData>("/admin/construction/project", data);
    return response.data;
  },

};
