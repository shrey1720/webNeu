import React from "react";
import style from "../module/auth.module.css";
import images from "../assets/images";
import { Link } from "react-router-dom";

const Login = () => {
  return (
    <div className={style.outer}>
      <div className={style.wrapper}>
        <div className={style.close_btn}>&times;</div>
        <form>
          <h2>Login</h2>
          <div className={style.input_field}>
            <input type="text" required />
            <label>Enter your email</label>
          </div>
          <div className={style.input_field}>
            <input type="password" required />
            <label>Enter your password</label>
          </div>
          <div className={style.forget}>
            <a href="./Home.jsx">Forgot password?</a>
          </div>
          <button type="submit">Log In</button>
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
            Don't have an account?
            {/* <a href="./Home.jsx">Register</a> */}
            <Link to="/auth/register">&nbsp;Register</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
