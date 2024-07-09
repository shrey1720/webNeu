import React from "react";
import style from "../module/auth.module.css";
import { Link } from "react-router-dom";
import { FaSquareGithub, FaLinkedin, FaGoogle } from "react-icons/fa6";
import { IoIosReturnLeft } from "react-icons/io";
import Button from "./Button";
const Login = () => {
  return (
    <div className={style.outer}>
      <div className={style.wrapper}>
        <form>
          <Button className={style.button} type="submit">
          
              <FaLinkedin size={30} className={style.Icon} />
              <span>Log In with LinkedIn</span>
      
          </Button>
          <Button type="submit" className={style.button}>
            <FaSquareGithub size={30} className={style.Icon} />
            <span>Log In with GitHub</span>
          </Button>
          <Button type="submit" className={style.button}>
            <FaGoogle size={30} className={style.Icon} />
            <span>Log In with Google</span>
          </Button>
        </form>
        <Link to="/home">
          <div type="submit" className={style.back}>
            <IoIosReturnLeft size={25} />
            <span>Return Home</span>
          </div>
        </Link>
      </div>
    </div>
  );
};

export default Login;
