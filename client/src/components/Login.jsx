import React, { useState } from "react";
import style from "../module/auth.module.css";
import { Link } from "react-router-dom";
import { IoLogoLinkedin } from "react-icons/io";
import { ImGoogle2 } from "react-icons/im";
import { FaSquareGithub } from "react-icons/fa6";

const Login = () => {
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = () => {
    setShowPassword((prevShowPassword) => !prevShowPassword);
  };

  return (
    <div className={style.outer}>
      <div className={style.wrapper}>
        <Link to="/">
          <div className={style.closeBtn}>&times;</div>
        </Link>
        <form>
          <button type="submit" className={style.googleButton}>
            <ImGoogle2 size={20} className={style.googleIcon} />
            <span>Log In with Google</span>
          </button>
        </form>
        <div className={style.line}></div>

        <div className={style.social}>
          <Link to="/" target="_blank" className={style.socialIcon}>
            <IoLogoLinkedin size={35} />
          </Link>
          <Link to="/" target="_blank" className={style.socialIcon}>
            <FaSquareGithub size={35} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Login;
