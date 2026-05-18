// src/api/axiosInstance.ts
import axios from "axios";

const axiosInstance = axios.create({
  baseURL: "http://localhost:8080",
});

// 🔐 Attach JWT to every protected request
axiosInstance.interceptors.request.use(
  config => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  error => Promise.reject(error)
);

// 🚨 Handle session expiry globally
axiosInstance.interceptors.response.use(
  response => response,
  error => {
    if (
      error.response?.status === 401 ||
      error.response?.status === 403
    ) {
      localStorage.clear();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
