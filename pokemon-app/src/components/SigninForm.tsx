import { useState } from "react";

type Props = {
  setIsLoggedIn: (v: boolean) => void;
};

function LoginForm({ setIsLoggedIn }: Props) {
  const [email, setEmail] = useState("");
  const [empId, setEmpId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    const saved = localStorage.getItem("phenomUser");
    if (!saved) {
      alert("Please sign up first!");
      return;
    }

    const user = JSON.parse(saved);
    console.log(user);

    if (email === user.email && empId === user.empId && password === user.password) {
      setIsLoggedIn(true); 
    } else {
      alert("Incorrect login details!");
    }
  };

  return (
    <form>
      <label>Employee Email</label><br/>
      <input value={email} onChange={(e) => setEmail(e.target.value)} />

      <br/><br/>

      <label>Employee ID</label><br/>
      <input value={empId} onChange={(e) => setEmpId(e.target.value)} />

      <br/><br/>

      <label>Password</label><br/>
      <input
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br/><br/>

      <div className='buttonSubmit'>
        <button className='submitbuttonclass' type="button" onClick={handleLogin}>
          Submit
        </button>
      </div>
    </form>
  );
}

export default LoginForm;
