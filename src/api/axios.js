import axios from "axios";
import { getToken } from "./token";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "https://19760526a578.ngrok-free.app/api/auth",
  headers: {
    'ngrok-skip-browser-warning': 'true'
  }
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
