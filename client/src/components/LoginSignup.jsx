import React, { useState, useEffect } from "react";
import style from "../module/auth.module.css";
import images from "../assets/images";

const LoginSignup = ({ page }) => {
  const [isLogin, setIsLogin] = useState(true);
  useEffect(() => {
    setIsLogin(page === "login");
  }, [page]);

  const toggleForm = () => {
    setIsLogin(!isLogin);
  };

  return (
    <center className={style.wrapper}>
      <div className={style.close_btn}>&times;</div>
      <form>
        <h2>{isLogin ? "Login" : "Register"}</h2>
        <div className={style.input_field}>
          <input type="email" required />
          <label>Enter your email</label>
        </div>
        <div className={style.input_field}>
          <input type="password" required />
          <label>Enter your password</label>
        </div>
        {!isLogin && (
          <div className={style.input_field}>
            <input type="password" required />
            <label>Confirm your password</label>
          </div>
        )}
        {isLogin ? (
          <div className={style.forget}>
            <a href="./Home.jsx">Forgot password?</a>
          </div>
        ) : null}
        <button type="submit">{isLogin ? "Log In" : "Register"}</button>
      </form>
      <div className={style.line}></div>
      <div className={style.social}>
        <a href="./Home.jsx" target="_blank" className={style.social_icon}>
          <img src={images.Github} alt="" className={style.logo} />
        </a>
        <a href="./Home.jsx" target="_blank" className={style.social_icon}>
          <img src={images.Google} alt="" className={style.logo} />
        </a>
        <a href="./Home.jsx" target="_blank" className={style.social_icon}>
          <img src={images.Linkedin} alt="" className={style.logo} />
        </a>
      </div>
      <div className={style.register}>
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
