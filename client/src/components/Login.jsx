import React from "react";
import style from "../module/auth.module.css";
import { Link } from "react-router-dom";
import { FaSquareGithub, FaLinkedin, FaGoogle } from "react-icons/fa6";
import { IoIosReturnLeft } from "react-icons/io";

const Login = () => {
  const handleSubmit = (type) => {
    window.open(
      `${process.env.REACT_APP_BASE_URL}auth/api/v1/${type}/register`,
      "_self"
    );
  };

  return (
    <div className={style.outer}>
      <div className={style.wrapper}>
        <form className={style.form}>
          <button
            className="button"
            onClick={(e) => {
              e.preventDefault();
              handleSubmit("google");
            }}
          >
            <FaGoogle size={30} className={style.Icon} />
            <span>Log In with Google</span>
          </button>
          <button
            className="button"
            onClick={(e) => {
              e.preventDefault();
              handleSubmit("linkedin");
            }}
          >
            <FaLinkedin size={30} className={style.Icon} />
            <span>Log In with LinkedIn</span>
          </button>
          <button
            className="button"
            onClick={(e) => {
              e.preventDefault();
              handleSubmit("github");
            }}
          >
            <FaSquareGithub size={30} className={style.Icon} />
            <span>Log In with GitHub</span>
          </button>
        </form>
        <Link to="/">
          <div type="submit" className={style.back}>
            <IoIosReturnLeft size={25} />
            <span>Return Home</span>
          </div>
        </Link>
        <p className={style.cookieNotice}>
          The website collects cookies for better user experience. Please ensure
          that the third-party cookies are enabled in your browser settings.{" "}
          <a
            target="_blank"
            rel="noreferrer"
            href="https://akohubteam.medium.com/how-to-enable-third-party-cookies-on-your-browsers-f9a8143b8cc5"
          >
            Learn more
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
