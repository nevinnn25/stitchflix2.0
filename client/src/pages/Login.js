import React, { useContext, useState } from "react";
import { UserContext } from "../context/UserContext";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const { toggleLogin } = useContext(UserContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    toggleLogin(); // log in
    alert(`Logged in as ${email}`);
    navigate("/"); // redirect home
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "50px auto", backgroundColor: "#020202ff", borderRadius: "10px", border: "1px solid #e0d8c3" }}>
      <h2 style={{ textAlign: "center", color: "#dbce19ff" }}>Login</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
        <label>Email:</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ padding: "8px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #7a5230" }} />

        <label>Password:</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ padding: "8px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #7a5230" }} />

        <button type="submit" style={{ padding: "10px", backgroundColor: "#181716ff", border: "none", borderRadius: "5px", cursor: "pointer", color: "#fff" }}>Login</button>
      </form>
    </div>
  );
};

export default Login;
