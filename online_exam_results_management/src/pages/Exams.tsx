import { useEffect, useState } from "react";
import { getExamsPaged, startExam } from "../api/examApi";
import { useNavigate } from "react-router-dom";
import "../styles/exams.css";

type Exam = {
  id: string;
  subjectName: string;
};

export default function Exams() {
  const [exams, setExams] = useState<Exam[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);

  const navigate = useNavigate();

  // 🔐 AUTH DATA (DO NOT MODIFY LOGIN / REGISTER)
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const studentId = localStorage.getItem("studentId");

  // 🔐 AUTH GUARD
  useEffect(() => {
    if (!token || role !== "STUDENT" || !studentId) {
      navigate("/login");
    }
  }, [token, role, studentId, navigate]);

  // 📦 LOAD EXAMS (THIS FIXES THE ISSUE)
  useEffect(() => {
    if (!token || !studentId) return;

    const loadExams = async () => {
      try {
        const res = await getExamsPaged(
          studentId,
          search,
          page,
          5
        );

        setExams(res.data.content || []);
        setTotalPages(res.data.totalPages || 0);
      } catch (err) {
        console.error("Failed to load exams:", err);
      }
    };

    loadExams();
  }, [search, page, token, studentId]);

  // ▶️ START EXAM
  const handleStartExam = async (examId: string) => {
    try {
      localStorage.setItem("currentExamId", examId);
      const res = await startExam(examId);
      navigate(`/instructions/${res.data.id}`);
    } catch (err: any) {
      const message =
        err?.response?.data?.message ||
        err?.response?.data?.error ||
        "";

      if (
        message.toLowerCase().includes("already") ||
        message.toLowerCase().includes("attempt")
      ) {
        alert("⚠️ You have already attempted this exam.");
        return;
      }

      alert("❌ Unable to start exam.");
    }
  };

  return (
    <div className="exams-page">
      <h2 className="exams-title">Available Exams</h2>

      <input
        className="search-input"
        placeholder="Search exam..."
        value={search}
        onChange={e => {
          setSearch(e.target.value);
          setPage(0);
        }}
      />

      {exams.length === 0 && (
        <p className="center-text">No exams available</p>
      )}

      {exams.map(exam => (
        <div key={exam.id} className="exam-card">
          <span className="exam-name">{exam.subjectName}</span>

          <button
            className="start-btn"
            onClick={() => handleStartExam(exam.id)}
          >
            Start Exam
          </button>
        </div>
      ))}

      {totalPages > 0 && (
        <div className="pagination">
          <button
            disabled={page === 0}
            onClick={() => setPage(p => p - 1)}
          >
            Prev
          </button>

          <span>
            Page {page + 1} of {totalPages}
          </span>

          <button
            disabled={page === totalPages - 1}
            onClick={() => setPage(p => p + 1)}
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
}
