// src/pages/Register.tsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerStudent } from "../api/studentApi";
import "../styles/form.css";

export default function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    rollNumber: "",
    studentName: "",
    email: "",
    yearOfStudy: "",
    isActive: true
  });

  const submit = async () => {
    try {
      await registerStudent(form);
      alert("Registration successful");
      navigate("/login");
    } catch (err) {
      console.error("Registration error:", err);
      alert("Registration failed");
    }
  };

  return (
    <div className="card">
      <h2>Register</h2>

      <input
        placeholder="Roll Number"
        onChange={e =>
          setForm({ ...form, rollNumber: e.target.value })
        }
      />

      <input
        placeholder="Student Name"
        onChange={e =>
          setForm({ ...form, studentName: e.target.value })
        }
      />

      <input
        placeholder="Email"
        onChange={e =>
          setForm({ ...form, email: e.target.value })
        }
      />

      <input
        placeholder="Year of Study | Passed Out Year"
        onChange={e =>
          setForm({ ...form, yearOfStudy: e.target.value })
        }
      />

      <button onClick={submit}>Register</button>
    </div>
  );
}
