import { useState, useEffect } from "react";
import { createExam, getAllExams } from "../../api/examApi";
import { useNavigate } from "react-router-dom";
import type { Exam } from "../../models/Exam";
import "../../styles/teacher.css";

export default function CreateExam() {

  const navigate = useNavigate();

  // 🔐 JWT-based auth
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");

  const [subjectName, setSubjectName] = useState("");
  const [dateOfExam, setDateOfExam] = useState("");
  const [existingExams, setExistingExams] = useState<Exam[]>([]);

  // 🚫 Block unauthorized access
  if (!token || role !== "TEACHER") {
    return <p className="error-text">Unauthorized access. Please login as Teacher.</p>;
  }

  useEffect(() => {
    fetchExistingExams();
  }, []);

  const fetchExistingExams = async () => {
    try {
      const res = await getAllExams();
      setExistingExams(res.data);
    } catch (error) {
      console.error("Failed to fetch exams", error);
    }
  };

  const submit = async () => {
    try {
      const res = await createExam({
        subjectName,
        dateOfExam,
        isActive: true
      });

      // ✅ Store only examId
      localStorage.setItem("examId", res.data.id);
      navigate("/teacher/add-questions");
    } catch (error) {
      alert("Failed to create exam");
    }
  };

  return (
    <div className="teacher-page">

      {existingExams.length > 0 && (
        <div className="existing-exams">
          <h3>Existing Exams</h3>
          <table>
            <thead>
              <tr>
                <th>Subject</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {existingExams.map(exam => (
                <tr key={exam.id}>
                  <td>{exam.subjectName}</td>
                  <td>{exam.dateOfExam}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      <h2>Create Exam</h2>

      <input
        placeholder="Subject Name"
        value={subjectName}
        onChange={e => setSubjectName(e.target.value)}
      />

      <input
        type="date"
        value={dateOfExam}
        onChange={e => setDateOfExam(e.target.value)}
      />

      <button className="teacher-btn" onClick={submit}>
        Create Exam
      </button>
    </div>
  );
}
