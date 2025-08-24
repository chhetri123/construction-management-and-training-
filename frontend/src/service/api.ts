import axios from "axios";
import { config } from "@/config/env";
import { getAuthToken, removeAuthToken } from "@/lib/cookies";
import { AuthError } from "@/types/error.types";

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
      if (error.response.status === 401) {
        removeAuthToken();
      }
      return Promise.reject(error as AuthError);
    }
    return Promise.reject(error);
  }
);

export default api;
