import axios from "axios";
import { obterToken } from "../services/sessaoService";

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "https://localhost:7148/api/",
  timeout: 15000,
});

api.interceptors.request.use((config) => {
  const token = obterToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});
