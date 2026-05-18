import axios from "./axiosInstance";

export const addQuestions = (examId: string, questions: unknown[]) =>
  axios.post(`/teachers/exams/${examId}/questions`, questions);

export const getQuestionsForAttempt = (attemptId: string) =>
  axios.get(`/questions/examattempt/${attemptId}`);
