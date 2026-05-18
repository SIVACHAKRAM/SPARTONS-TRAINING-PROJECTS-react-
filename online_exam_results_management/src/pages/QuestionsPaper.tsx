import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getQuestionsForAttempt } from "../api/questionApi";
import { submitAttempt } from "../api/attemptApi";
import type { Question } from "../models/Question";
import "../styles/question.css";

export default function QuestionsPaper() {
  const { attemptId } = useParams<{ attemptId: string }>();
  const navigate = useNavigate();

  const [questions, setQuestions] = useState<Question[]>([]);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [timeLeft, setTimeLeft] = useState(10 * 60);
  const [loading, setLoading] = useState(true);

  const submittedRef = useRef(false);

  // 🔐 AUTH GUARD
  useEffect(() => {
    const token = localStorage.getItem("token");
    const role = localStorage.getItem("role");

    if (!token || role !== "STUDENT") {
      navigate("/login");
    }
  }, [navigate]);

  // 📥 LOAD QUESTIONS
  useEffect(() => {
    if (!attemptId) {
      alert("Invalid exam attempt");
      navigate("/exams");
      return;
    }

    getQuestionsForAttempt(attemptId)
      .then(res => {
        setQuestions(res.data);
        setAnswers(new Array(res.data.length).fill(""));
      })
      .catch(err => {
        console.error("Failed to load questions:", err);
        alert("Failed to load questions");
        navigate("/exams");
      })
      .finally(() => setLoading(false));
  }, [attemptId, navigate]);

  // ⏱ TIMER (SAFE VERSION)
  useEffect(() => {
    if (submittedRef.current) return;

    const timer = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timer);
          handleSubmit();
          return 0;
        }
        return t - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  // ✅ SUBMIT EXAM (SAFE)
  const handleSubmit = useCallback(async () => {
    if (!attemptId || submittedRef.current) return;

    submittedRef.current = true;

    try {
      await submitAttempt(attemptId, answers);

      // ✅ UI-only completed tracking
      const examId = localStorage.getItem("currentExamId");
      if (examId) {
        const completed: string[] = JSON.parse(
          localStorage.getItem("completedExams") || "[]"
        );

        if (!completed.includes(examId)) {
          completed.push(examId);
          localStorage.setItem("completedExams", JSON.stringify(completed));
        }

        localStorage.removeItem("currentExamId");
      }

      navigate(`/result/${attemptId}`);
    } catch (err) {
      console.error("Submit failed:", err);
      alert("Failed to submit exam");
    }
  }, [answers, attemptId, navigate]);

  const selectAnswer = (option: string) => {
    setAnswers(prev => {
      const updated = [...prev];
      updated[current] = option;
      return updated;
    });
  };

  if (loading) return <p className="center">Loading questions...</p>;
  if (!questions.length) return <p className="center">No questions found</p>;

  const q = questions[current];
  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;

  return (
    <div className="qp-container">
      <div className="timer">
        Time Left: {minutes}:{seconds.toString().padStart(2, "0")}
      </div>

      <h3>
        Question {current + 1} of {questions.length}
      </h3>

      <p className="qp-question">{q.questionText}</p>

      {["A", "B", "C", "D"].map(opt => {
        const value = q[`option${opt}` as keyof Question] as string;
        return (
          <label key={opt} className="qp-option">
            <input
              type="radio"
              checked={answers[current] === opt}
              onChange={() => selectAnswer(opt)}
            />
            {opt}. {value}
          </label>
        );
      })}

      <div className="qp-nav">
        <button disabled={current === 0} onClick={() => setCurrent(c => c - 1)}>
          Previous
        </button>

        {current === questions.length - 1 ? (
          <button className="submit-btn" onClick={handleSubmit}>
            Submit Exam
          </button>
        ) : (
          <button onClick={() => setCurrent(c => c + 1)}>Next</button>
        )}
      </div>
    </div>
  );
}
