import { useState } from "react";

function SignupForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [empId, setEmpId] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleSignup = () => {
    if (!name || !email || !empId || !password || !confirm) {
      alert("All fields are required!");
      return;
    }

    if (password !== confirm) {
      alert("Passwords do not match!");
      return;
    }

    localStorage.setItem("phenomUser", JSON.stringify({
      name, email, empId, password
    }));

    alert("Signup successful! You can now sign in.");
  };

  return (
    <form>
      <label>Name</label><br/>
      <input value={name} onChange={(e) => setName(e.target.value)} />

      <br/><br/>

      <label>Email</label><br/>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />

      <br/><br/>

      <label>Employee ID</label><br/>
      <input value={empId} onChange={(e) => setEmpId(e.target.value)} />

      <br/><br/>

      <label>Password</label><br/>
      <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />

      <br/><br/>

      <label>Confirm Password</label><br/>
      <input type="password" value={confirm} onChange={(e) => setConfirm(e.target.value)} />

      <br/><br/>

      <div className='buttonSubmit'>
        <button className='submitbuttonclass' type="button" onClick={handleSignup}>
          Create Account
        </button>
      </div>
    </form>
  );
}

export default SignupForm;
