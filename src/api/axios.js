import axios from "axios";
import { getToken } from "./token";

const api = axios.create({
  baseURL: "https://eae3bdd6feaf.ngrok-free.app/api/auth",
});

api.interceptors.request.use((config) => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export default api;
