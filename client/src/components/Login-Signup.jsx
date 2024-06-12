import React, { useState } from "react";
import "./login-signup.css";
import images from "../assets/images";

const LoginSignup = () => {
  const [isLogin, setIsLogin] = useState(true);

  const toggleForm = () => {
    setIsLogin(!isLogin);
  };

  return (
    <center className="wrapper">
      <div className="close-btn">&times;</div>
      <form>
        <h2>{isLogin ? "Login" : "Register"}</h2>
        <div className="input-field">
          <input type="email" required />
          <label>Enter your email</label>
        </div>
        <div className="input-field">
          <input type="password" required />
          <label>Enter your password</label>
        </div>
        {!isLogin && (
          <div className="input-field">
            <input type="password" required />
            <label>Confirm your password</label>
          </div>
        )}
        {isLogin ? (
          <div className="forget">
            <a href="./Home.jsx">Forgot password?</a>
          </div>
        ) : null}
        <button type="submit">{isLogin ? "Log In" : "Register"}</button>
      </form>
      <div className="line"></div>
      <div className="social">
        <a href="./Home.jsx" target="_blank" className="social-icon">
          <img src={images.Github} alt="" className="logo" />
        </a>
        <a href="./Home.jsx" target="_blank" className="social-icon">
          <img src={images.Google} alt="" className="logo" />
        </a>
        <a href="./Home.jsx" target="_blank" className="social-icon">
          <img src={images.Linkedin} alt="" className="logo" />
        </a>
      </div>
      <div className="register">
        <p>
          {isLogin ? "Don't have an account? " : "Already have an account? "}
          <a href="./Home.jsx" onClick={toggleForm}>
            {isLogin ? "Register" : "Login"}
          </a>
        </p>
      </div>
    </center>
  );
};

export default LoginSignup;
