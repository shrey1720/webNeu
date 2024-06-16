import React from "react";
import style from "../module/auth.module.css";
import images from "../assets/images";
import { Link } from "react-router-dom";

const Signup = () => {
  return (
    <div className={style.outer}>
      <div className={style.wrapper}>
        <div className={style.close_btn}>&times;</div>
        <form>
          <h2>Register</h2>
          <div className={style.input_field}>
            <input type="text" required />
            <label>Enter your email</label>
          </div>
          <div className={style.input_field}>
            <input type="password" required />
            <label>Enter your password</label>
          </div>
          <div className={style.input_field}>
            <input type="password" required />
            <label>Confirm your password</label>
          </div>
          <button type="submit">Register</button>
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
            Already have an account?
            {/* <a href="./Home.jsx">Login</a> */}
            <Link to="/auth/login">&nbsp;Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
