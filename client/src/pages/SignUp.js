import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignUp = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Account created for ${email}`);
    navigate("/login"); // redirect to login
  };

  return (
    <div style={{ padding: "20px", maxWidth: "400px", margin: "50px auto", backgroundColor: "#fff8f0", borderRadius: "10px", border: "1px solid #e0d8c3" }}>
      <h2 style={{ textAlign: "center", color: "#7a5230" }}>Sign Up</h2>
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column" }}>
        <label>Email:</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required style={{ padding: "8px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #7a5230" }} />

        <label>Password:</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required style={{ padding: "8px", marginBottom: "10px", borderRadius: "5px", border: "1px solid #7a5230" }} />

        <button type="submit" style={{ padding: "10px", backgroundColor: "#d4af37", border: "none", borderRadius: "5px", cursor: "pointer", color: "#fff" }}>Sign Up</button>
      </form>
    </div>
  );
};

export default SignUp;
