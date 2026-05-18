import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {login } from "../api/authApi";
import "../styles/form.css";

export default function Login() {
  const navigate = useNavigate();
  const [rollNumber, setRollNumber] = useState("");
  const [email, setEmail] = useState("");

  const submit = async () => {
    try {
      const res = await login({
        username: rollNumber,
        secret: email
      });

      // ✅ STRICT ROLE CHECK
      if (res.data.role !== "STUDENT") {
        alert("Not a student account");
        return;
      }

      // ✅ STORE AUTH DATA
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("role", "STUDENT");
      localStorage.setItem("username", rollNumber);

      navigate("/exams");
    } catch {
      alert("Invalid student credentials");
    }
  };

  return (
    <div className="card">
      <h2>Student Login</h2>

      <input
        placeholder="Roll Number"
        onChange={e => setRollNumber(e.target.value)}
      />

      <input
        placeholder="Email"
        onChange={e => setEmail(e.target.value)}
      />

      <button onClick={submit}>Login</button>
    </div>
  );
}