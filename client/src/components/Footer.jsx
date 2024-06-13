import React from "react";
import style from "../module/footer.module.css";
import images from "../assets/images";
const Footer = () => {
  return (

      <footer className={style.footer}>
        <div className={style.footer-content}>
          <div className={style.footer-container}>
            <div className={style.footer-section}>
              <div className={style.footer-header}>CONNECT WITH US</div>
              <div className={style.footer-item}>+91 9898123</div>
              <div className={style.footer-item}>xyz.nueralise@gmail.com</div>
            </div>
            <div className={style.footer-section}>
              <div className={style.footer-header}>FOLLOW US</div>
              <div className={style.footer-social}>
                <a
                  href="./Home.jsx"
                  target="_blank"
                  className={style.social-icon}
                >
                  <img src={images.IG} alt="" className={style.footer-logo} />
                </a>
                <a
                  href="./Home.jsx"
                  target="_blank"
                  className={style.social-icon}
                >
                  <img src={images.FB} alt="" className={style.footer-logo} />
                </a>
                <a
                  href="./Home.jsx"
                  target="_blank"
                  className={style.social-icon}
                >
                  <img
                    src={images.Linkedin}
                    alt=""
                    className={style.footer-logo}
                  />
                </a>
                <a
                  href="./Home.jsx"
                  target="_blank"
                  className={style.social-icon}
                >
                  <img src={images.X} alt="" className={style.footer-logo} />
                </a>
                <a
                  href="./Home.jsx"
                  target="_blank"
                  className={style.social-icon}
                >
                  <img src={images.YT} alt="" className={style.footer-logo} />
                </a>
              </div>
            </div>
          </div>
          <div className={style.footer-container}>
            <img
              src={images.Logo_no_bg}
              alt=""
              className={style.footer-logo-main}
            />
          </div>
          <div className={style.footer-container}>
            <div className={style.footer-section}>
              <div className={style.footer-header}>FOR LATEST UPDATES</div>
              <div className={style.footer-text}>
                Write your email down to get news about any upcoming activities!
              </div>
              <div className={style.footer-form - container}>
                <form className={style.footer-form}>
                  <input
                    type="text"
                    className={style.footer-input}
                    placeholder="Email address"
                  />
                  <button className={style.footer-button}>SUBMIT</button>
                </form>
              </div>
            </div>
            <div className={style.footer-section}>
              <div className={style.footer-header}>VISIT US AT</div>
              <a
                href="https://maps.app.goo.gl/maGsPTxSYLHVUrUo8"
                target="_blank"
                rel="noopener noreferrer"
                className={style.footer-visit-link}
              >
                <img src={images.Locn} alt="" className={style.footer-logo} />
                <div className={style.footer-text}>
                  FTE - The Maharaja Sayajirao University
                </div>
              </a>
            </div>
          </div>
        </div>
        <div className={style.footer-credits}>
          <p className="">© website handled by</p>
          <p className={style.footer-credits-link}>WEB TEAM'24</p>
        </div>
      </footer>

  );
};

export default Footer;
