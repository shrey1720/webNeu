import React, { useState } from "react";
import style from "../module/auth.module.css";
import { Link } from "react-router-dom";
import { IoMdEye } from "react-icons/io";
import { IoEyeOff } from "react-icons/io5";
import { IoLogoLinkedin } from "react-icons/io";
import { ImGoogle2 } from "react-icons/im";
import { FaSquareGithub } from "react-icons/fa6";

const Signup = () => {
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
          <h2>Register</h2>
          <div className={style.inputField}>
            <input type="text" required />
            <label>Enter your email</label>
          </div>
          <div className={style.inputField}>
            <input
              type={showPassword ? "text" : "password"}
              required
              onCopy={(e) => e.preventDefault()}
              onPaste={(e) => e.preventDefault()}
            />
            <label>Enter your password</label>
            <span
              onClick={togglePasswordVisibility}
              className={style.eyeIcon}
              style={{
                position: "absolute",
                right: "10px",
                top: "70%",
                transform: "translateY(-50%)",
                cursor: "pointer",
              }}
            >
              {!showPassword ? (
                <IoMdEye color="a2eaff" size={30} />
              ) : (
                <IoEyeOff color="a2eaff" size={30} />
              )}
            </span>
          </div>
          <div className={style.inputField}>
            <input type="password" required />
            <label>Confirm your password</label>
          </div>
          <button type="submit">Register</button>
        </form>
        <div className={style.line}></div>
        <div className={style.social}>
          <Link to="/" target="_blank" className={style.socialIcon}>
            <IoLogoLinkedin size={35} />
          </Link>
          <Link to="/" target="_blank" className={style.socialIcon}>
            <ImGoogle2 size={35} />
          </Link>
          <Link to="/" target="_blank" className={style.socialIcon}>
            <FaSquareGithub size={35} />
          </Link>
        </div>
        <div className={style.register}>
          <p>
            Already have an account?
            <Link to="/auth/login">&nbsp;Login</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Signup;
