import React from "react";
import "./LoginModal.css";

const LoginModal = ({ isOpen, onClose, mode, setMode }) => {
  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-box" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close-icon" onClick={onClose}>&times;</button>

        <h2 className="modal-title">{mode === "login" ? "Welcome Back" : "Join StitchFlix 2.0"}</h2>
        <p className="modal-subtitle">
          {mode === "login" ? "Login to access your account" : "Create an account to start shopping"}
        </p>

        <form className="modal-form">
          <div className="input-group">
            <input type="email" placeholder="Email Address" required />
          </div>
          <div className="input-group">
            <input type="password" placeholder="Password" required />
          </div>

          {mode === "signup" && (
            <div className="input-group">
              <input type="password" placeholder="Confirm Password" required />
            </div>
          )}

          <button type="submit" className="modal-submit-btn">
            {mode === "login" ? "Log In" : "Create Account"}
          </button>
        </form>

        <div className="modal-footer">
          {mode === "login" ? (
            <p>
              Don't have an account?{" "}
              <span onClick={() => setMode("signup")}>Sign Up</span>
            </p>
          ) : (
            <p>
              Already have an account?{" "}
              <span onClick={() => setMode("login")}>Log In</span>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginModal;
