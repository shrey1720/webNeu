import React, { useRef } from "react";
import style from "../module/footer.module.css";
import images from "../assets/images";
import { FaWhatsapp, FaDiscord } from "react-icons/fa";
import { IoLogoInstagram } from "react-icons/io";
import { IoLogoLinkedin } from "react-icons/io";
import { FaSquareGithub } from "react-icons/fa6";
import { TiLocation } from "react-icons/ti";
import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
const envAccess = import.meta.env;

const Footer = () => {
  const { isLoggedIn } = useSelector((state) => state.user);
  const emailRef = useRef();
  const navigate = useNavigate();

  const submitNewsletter = () => {
    if (isLoggedIn) {
      axios
        .post(
          `${envAccess.VITE_REACT_APP_BASE_URL}newsLetter/api/v1/newsletter`,
          {
            email: emailRef.current.value,
          },
          {
            withCredentials: true,
          }
        )
        .then((res) => {
          emailRef.current.value = "";
          toast.success(res?.data?.message, {
            autoClose: 1500,
            closeButton: false,
          });
        })
        .catch((err) => {
          console.error(err);
        });
    } else {
      navigate("/auth/login");
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    submitNewsletter();
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submitNewsletter();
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
              <Link
                to="mailto:neuralize@msubaroda.ac.in"
                className={style.footerItem}
              >
                neuralize@msubaroda.ac.in
              </Link>
            </div>
            <div className={style.footerSection}>
              <div className={style.footerHeader}>FOLLOW US</div>
              <div className={style.footerSocial}>
                <Link
                  to="https://github.com/neuralize-club"
                  target="_blank"
                  className={style.socialIcon}
                >
                  <FaSquareGithub size={35} />
                </Link>
                <Link
                  to="https://chat.whatsapp.com/JVldc40f3UVHCmN9S8CWNf"
                  target="_blank"
                  className={style.socialIcon}
                >
                  <FaWhatsapp size={35} />
                </Link>
                <Link
                  to="https://www.instagram.com/neuralizeclub"
                  target="_blank"
                  className={style.socialIcon}
                >
                  <IoLogoInstagram size={35} />
                </Link>
                <Link
                  to="https://www.linkedin.com/company/neuralizeclub"
                  target="_blank"
                  className={style.socialIcon}
                >
                  <IoLogoLinkedin size={35} />
                </Link>
                <Link
                  to="https://discord.gg/644d6EmQ7R"
                  target="_blank"
                  className={style.socialIcon}
                >
                  <FaDiscord size={35} />
                </Link>
              </div>
            </div>
          </div>
          <div className={style.footerContainer}>
            <img
              src={images.Logo_no_bg}
              alt="footer logo"
              loading="lazy"
              className={style.footerLogoMain}
            />
          </div>
          <div className={style.footerContainer}>
            <div className={style.footerSection}>
              <div className={style.footerHeader}>FOR LATEST UPDATES</div>
              <div className={style.footerText}>
                Write your email to get a newsletter every Saturday!
              </div>
              <div className={style.footerFormContainer}>
                <form className={style.footerForm} onSubmit={handleSubmit}>
                  <input
                    type="email"
                    className={style.footerInput}
                    placeholder="Email address"
                    ref={emailRef}
                    required
                    onKeyDown={handleKeyDown}
                  />
                  <button type="submit" className={style.footerButton}>
                    SUBMIT
                  </button>
                </form>
              </div>
            </div>
            <div className={style.footerSection}>
              <div className={style.footerHeader}>VISIT US AT</div>
              <Link
                to="https://maps.app.goo.gl/maGsPTxSYLHVUrUo8"
                target="_blank"
                className={style.footerVisitLink}
              >
                <TiLocation size={35} className={style.locnLogo} />
                <div className={style.footerText}>
                  FTE - The Maharaja Sayajirao University
                </div>
              </Link>
            </div>
          </div>
        </div>
        <div className={style.footerCredits}>
          © website handled by &nbsp;<Link to="/team"> WEB TEAM'24</Link>
        </div>
      </footer>
    </>
  );
};

export default Footer;
