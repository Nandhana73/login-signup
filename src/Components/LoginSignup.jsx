import React, { useState } from "react";
import "./LoginSignup.css";

const LoginSignup = () => {
  const [action, setAction] = useState("signup");

  return (
    <div className="wrapper">
      <div className="form-box">
        <h2>{action === "signup" ? "Create Account" : "Login"}</h2>

        {action === "signup" && (
          <input type="text" placeholder="Full Name" required />
        )}

        <input type="email" placeholder="Email" required />
        <input type="password" placeholder="Password" required />

        <button className="btn">
          {action === "signup" ? "Sign Up" : "Login"}
        </button>

        <p className="toggle">
          {action === "signup" ? (
            <>Already have an account? <span onClick={() => setAction("login")}>Login</span></>
          ) : (
            <>Don't have an account? <span onClick={() => setAction("signup")}>Sign Up</span></>
          )}
        </p>
      </div>
    </div>
  );
};

export default LoginSignup;
