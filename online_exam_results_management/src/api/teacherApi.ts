import axios from "./axiosInstance";

export const teacherLogin = (teacherId: string, password: string) =>
  axios.post("/teachers/login", null, {
    params: { teacherId, password }
  });

export const addQuestions = (teacherId: string,examId: string,questions: unknown[]) =>
  axios.post(
    `/teachers/${teacherId}/exams/${examId}/questions`,questions
  );
