import React from "react";
import style from "../module/auth.module.css";
import { Link } from "react-router-dom";
import { FaSquareGithub, FaLinkedin, FaGoogle } from "react-icons/fa6";
import { IoIosReturnLeft } from "react-icons/io";
import { Helmet } from 'react-helmet-async';
const envAccess = import.meta.env;

const Login = () => {
  const handleSubmit = (type) => {
    window.open(
      `${envAccess.VITE_REACT_APP_BASE_URL}auth/api/v1/${type}/register`,
      "_self"
    );
   
  };
  return (
    <div className={style.outer}>
       <Helmet>
        <title>Login</title>
        <meta name="description" content="Login to Neuralize Club and dive into the future of AI with exclusive insights, discussions, and hands-on projects."></meta>
        <meta name="keywords" content="neuralize Club login, login neuralize, login to neuralize, signin neuralize, neuralize signin, join neuralize, how to join neuralize, how to login neuralize, login neuralize club, login neuralizeclub"></meta>
        <meta property="og:title" content="Login - Neuralize Club"></meta>
        <meta property="og:description" content="Login to Neuralize Club and dive into the future of AI with exclusive insights, discussions, and hands-on projects."></meta>
        <meta property="og:url" content="https://neuralize.in/auth/login"></meta>
        <meta name="twitter:title" content="Login"/>
        <meta name="twitter:description" content="Login to Neuralize Club and dive into the future of AI with exclusive insights, discussions, and hands-on projects." />
        <link rel="canonical" href="https://neuralize.in/auth/login"></link>
        <script type="application/ld+json">
        {`
          {
            "@context": "http://schema.org",
          "@type": "WebPage",
          "url": "https://neuralize.in/auth/login",
          "name": "Login",
          "description": "Login to Neuralize."
          }
          `}
        </script>
        <script type="application/ld+json">
        {`
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Neuralize Club",
              "item": "https://neuralize.in/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Login",
              "item": "https://neuralize.in/auth/login"
            }
          ]
        }
        `}
      </script>
      </Helmet>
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
