// src/api/studentApi.ts
import axios from "axios";
import axiosInstance from "./axiosInstance";
import type { StudentResponse } from "../models/Student";

const BASE_URL = "http://localhost:8080";

/* =======================
   🔓 PUBLIC APIs
   ======================= */

/**
 * ✅ Register student (NO JWT)
 */
export const registerStudent = (data: StudentResponse) =>
  axios.post(`${BASE_URL}/students/register`, data);

/* =======================
   🔐 PROTECTED APIs (JWT)
   ======================= */

/**
 * ✅ Get logged-in student profile
 */
export const getMyProfile = () =>
  axiosInstance.get("/students/me");

/**
 * ✅ Get all students (TEACHER)
 */
export const getAllStudents = () =>
  axiosInstance.get<StudentResponse[]>("/students");

/**
 * ✅ Get students with pagination (TEACHER)
 */
export const getStudentsPaged = (
  page: number,
  size: number,
  sortBy: string = "rollNumber"
) =>
  axiosInstance.get("/students/paged", {
    params: { page, size, sortBy }
  });

/**
 * ✅ Delete student (TEACHER)
 */
export const deleteStudent = (rollNumber: string) =>
  axiosInstance.delete(`/students/${rollNumber}`);
