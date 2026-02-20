import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { API } from "../api";

export default function AuthPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const register = async () => {
    try {
      await API.post("/auth/register", { name, email, password });
      alert("Registered! Now login.");
    } catch (err) {
      alert(err.response.data);
    }
  };

  const login = async () => {
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      navigate("/gallery");
    } catch (err) {
      alert(err.response.data);
    }
  };

  return (
    <div className="card">
      <h2>🔐 ShareSphere</h2>

      <input placeholder="Name" onChange={e => setName(e.target.value)} />
      <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />

      <button onClick={register}>Register</button>
      <button onClick={login}>Login</button>
    </div>
  );
}