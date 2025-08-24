import axios from "axios";
import { config } from "@/config/env";
import { getAuthToken, removeAuthToken } from "@/lib/cookies";

// Create an axios instance with default configuration
const api = axios.create({
  baseURL: config.api.baseUrl,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use(
  (config) => {
    const token = getAuthToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Handle unauthorized access
      if (error.response.status === 401) {
        removeAuthToken();
      }

      // Handle validation errors
      if (error.response.status === 400) {
        const errorData = error.response.data;
        if (errorData.errors) {
          error.validationErrors = errorData.errors;
        }
        error.message = errorData.message || "Bad Request";
      }
    }
    return Promise.reject(error);
  }
);

export default api;
