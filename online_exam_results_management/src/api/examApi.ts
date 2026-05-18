import axios from "axios";// 👨‍🎓 STUDENT

import axiosInstance from "./axiosInstance";

export const getExamsPaged = (
  studentId: string,
  search = "",
  page = 0,
  size = 5
) =>
  axiosInstance.get("/exams/paged", {
    params: { studentId, search, page, size }
  });


export const startExam = (examId: string) =>
  axios.post(`/examAttempt/exams/${examId}/start`);

// 👩‍🏫 TEACHER
export const getAllExams = () => axios.get("/exams");

export const createExam = (exam: { subjectName: string; dateOfExam: string; }) =>
  axios.post("/exams", exam);