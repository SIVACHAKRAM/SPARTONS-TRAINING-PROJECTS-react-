import { useState } from "react";
import { addQuestions } from "../../api/questionApi";
import "../../styles/teacher.css";

type Question = {
  questionText: string;
  optionA: string;
  optionB: string;
  optionC: string;
  optionD: string;
  correctAnswer: string;
};

export default function AddQuestions() {

  // 🔐 JWT-based auth
  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const examId = localStorage.getItem("examId");

  // 🚫 Block invalid session
  if (!token || role !== "TEACHER" || !examId) {
    return <p className="error-text">Unauthorized access. Please login again.</p>;
  }

  const [questions, setQuestions] = useState<Question[]>([
    {
      questionText: "",
      optionA: "",
      optionB: "",
      optionC: "",
      optionD: "",
      correctAnswer: ""
    }
  ]);

  const update = (index: number, field: keyof Question, value: string) => {
    const copy = [...questions];
    copy[index][field] = value;
    setQuestions(copy);
  };

  const addMore = () => {
    setQuestions([
      ...questions,
      {
        questionText: "",
        optionA: "",
        optionB: "",
        optionC: "",
        optionD: "",
        correctAnswer: ""
      }
    ]);
  };

 const submit = async () => {
  // 🚫 examId missing
  if (!examId) {
    alert("Session expired. Please create the exam again.");
    return;
  }

  // 🚫 empty questions
  if (questions.length === 0) {
    alert("Please add at least one question.");
    return;
  }

  // 🚫 validate questions
  for (let i = 0; i < questions.length; i++) {
    const q = questions[i];
    if (
      !q.questionText ||
      !q.optionA ||
      !q.optionB ||
      !q.optionC ||
      !q.optionD ||
      !q.correctAnswer
    ) {
      alert(`Please fill all fields in Question ${i + 1}`);
      return;
    }
  }

  try {
    console.log("Submitting questions:", questions);
    console.log("Exam ID:", examId);

    await addQuestions(examId, questions);

    alert("✅ Questions saved successfully");

    // optional cleanup
    localStorage.removeItem("examId");
  } catch (err: any) {
    console.error("Add questions error:", err);

    // 🔐 AUTH ISSUE
    if (err?.response?.status === 403) {
      alert("❌ You are not authorized to add questions.");
      return;
    }

    // ❌ EXAM NOT FOUND / INVALID
    if (err?.response?.status === 404) {
      alert("❌ Exam not found. Please create exam again.");
      return;
    }

    // ❌ BACKEND MESSAGE
    if (err?.response?.data?.message) {
      alert(`❌ ${err.response.data.message}`);
      return;
    }

    // ❌ FALLBACK
    alert("❌ Failed to save questions. Please try again.");
  }
};

  return (
    <div className="teacher-page">
      <h2>Add Questions</h2>

      {questions.map((q, i) => (
        <div key={i} className="question-card">
          <h4>Question {i + 1}</h4>

          <input placeholder="Question" onChange={e => update(i, "questionText", e.target.value)} />
          <input placeholder="Option A" onChange={e => update(i, "optionA", e.target.value)} />
          <input placeholder="Option B" onChange={e => update(i, "optionB", e.target.value)} />
          <input placeholder="Option C" onChange={e => update(i, "optionC", e.target.value)} />
          <input placeholder="Option D" onChange={e => update(i, "optionD", e.target.value)} />
          <input placeholder="Correct Answer (A/B/C/D)" onChange={e => update(i, "correctAnswer", e.target.value)} />
        </div>
      ))}

      <div className="actions">
        <button className="teacher-btn" onClick={addMore}>Add More</button>
        <button className="teacher-btn secondary" onClick={submit}>Save Questions</button>
      </div>
    </div>
  );
}
