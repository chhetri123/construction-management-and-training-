import {
  GalleryForm,
  GalleryResponse,
  GalleryDeleteRequest,
} from "@/types/gallery.types";
import api from "./api";

export const galleryService = {
  async getGalleryData(): Promise<GalleryForm> {
    const response = await api.get<GalleryResponse>("/admin/gallery");
    return response.data.data;
  },

  async uploadSingleFile(file: File, fieldName: string): Promise<string> {
    const formData = new FormData();
    formData.append(fieldName, file);
    const response = await api.post("/admin/gallery/upload", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
    return response.data.data[fieldName];
  },

  async deleteImage(deleteRequest: GalleryDeleteRequest): Promise<void> {
    const response = await api.delete("/admin/gallery", {
      data: deleteRequest,
    });
    return response.data;
  },

  async updateGalleryData(galleryData: GalleryForm): Promise<GalleryForm> {
    const formData = new FormData();

    if (galleryData.titleImage && galleryData.titleImage instanceof File) {
      formData.append("titleImage", galleryData.titleImage);
    }

    galleryData.training.forEach((img) => {
      if (img && img instanceof File) {
        formData.append(`training`, img);
      }
    });

    galleryData.construction.forEach((img) => {
      if (img && img instanceof File) {
        formData.append(`construction`, img);
      }
    });

    const response = await api.post("/admin/gallery", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data;
  },
};
