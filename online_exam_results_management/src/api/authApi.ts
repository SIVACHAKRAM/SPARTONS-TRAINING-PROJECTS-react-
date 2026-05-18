// src/api/authApi.ts
import axios from "axios";

const BASE_URL = "http://localhost:8080";

export const login = (data: {
  username: string;
  secret: string;
}) => {
  return axios.post(`${BASE_URL}/auth/login`, data);
};
