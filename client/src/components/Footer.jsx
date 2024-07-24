import React, { useRef } from "react";
import style from "../module/footer.module.css";
import images from "../assets/images";
import { FaWhatsapp, FaDiscord } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io";
import { IoLogoLinkedin } from "react-icons/io";
import { FaSquareGithub } from "react-icons/fa6";
import { TiLocation } from "react-icons/ti";
import { useSelector } from "react-redux";
import { Navigate, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";

const Footer = () => {
  const { isLoggedIn } = useSelector((state) => state.user);
  const emailRef = useRef();
  const navigate = useNavigate();
  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLoggedIn) {
      axios
        .post(
          `${process.env.REACT_APP_BASE_URL}newsLetter/api/v1/newsletter`,
          {
            email: emailRef.current.value,
          },
          {
            withCredentials: true,
          }
        )
        .then((res) => {
          emailRef.current.value = "";
          toast.success(res.data.message, {
            autoClose: 1500,
            closeButton: false,
          });
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      navigate("/auth/login");
    }
  };
  return (
    <>
      <ToastContainer />
      <footer className={style.footer} id="footer">
        <div className={style.footerContent}>
          <div className={style.footerContainer}>
            <div className={style.footerSection}>
              <div className={style.footerHeader}>CONNECT WITH US</div>
              <div className={style.footerItem}>neuralize@msubaroda.ac.in</div>
            </div>
            <div className={style.footerSection}>
              <div className={style.footerHeader}>FOLLOW US</div>
              <div className={style.footerSocial}>
                <a href="/" target="_blank" className={style.socialIcon}>
                  <FaSquareGithub size={35} className="" />
                </a>
                <a href="/" target="_blank" className={style.socialIcon}>
                  <FaWhatsapp size={35} className="" />
                </a>
                <a href="/" target="_blank" className={style.socialIcon}>
                  <IoLogoInstagram size={35} className="" />
                </a>
                <a href="/" target="_blank" className={style.socialIcon}>
                  <IoLogoLinkedin size={35} className="" />
                </a>
                <a href="/" target="_blank" className={style.socialIcon}>
                  <FaDiscord size={35} className="" />
                </a>
              </div>
            </div>
          </div>
          <div className={style.footerContainer}>
            <img
              src={images.Logo_no_bg}
              alt=""
              className={style.footerLogoMain}
            />
          </div>
          <div className={style.footerContainer}>
            <div className={style.footerSection}>
              <div className={style.footerHeader}>FOR LATEST UPDATES</div>
              <div className={style.footerText}>
                Write your email, to get latest updates!
              </div>
              <div className={style.footerFormContainer}>
                <form className={style.footerForm} onSubmit={handleSubmit}>
                  <input
                    type="email"
                    className={style.footerInput}
                    placeholder="Email address"
                    ref={emailRef}
                    required
                  />
                  <button type="submit"  className={style.footerButton} >
                    SUBMIT
                  </button>
                </form>
              </div>
            </div>
            <div className={style.footerSection}>
              <div className={style.footerHeader}>VISIT US AT</div>
              <a
                href="https://maps.app.goo.gl/maGsPTxSYLHVUrUo8"
                target="_blank"
                rel="noopener noreferrer"
                className={style.footerVisitLink}
              >
                <TiLocation size={35} className={style.locnLogo} />
                <div className={style.footerText}>
                  FTE - The Maharaja Sayajirao University
                </div>
              </a>
            </div>
          </div>
        </div>
        <div className={style.footerCredits}>
          © website handled by WEB TEAM'24
        </div>
      </footer>
    </>
  );
};

export default Footer;
