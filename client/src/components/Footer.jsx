import React from "react";
import style from "../module/footer.module.css";
import images from "../assets/images";

const Footer = () => {
  return (
    <footer className={style.footer}>
      <div className={style.footerContent}>
        <div className={style.footerContainer}>
          <div className={style.footerSection}>
            <div className={style.footerHeader}>CONNECT WITH US</div>
            <div className={style.footerItem}>+91 9898123</div>
            <div className={style.footerItem}>xyz.nueralise@gmail.com</div>
          </div>
          <div className={style.footerSection}>
            <div className={style.footerHeader}>FOLLOW US</div>
            <div className={style.footerSocial}>
              <a href="./Home.jsx" target="_blank" className={style.socialIcon}>
                <img src={images.IG} alt="" className={style.footerLogo} />
              </a>
              <a href="./Home.jsx" target="_blank" className={style.socialIcon}>
                <img src={images.FB} alt="" className={style.footerLogo} />
              </a>
              <a href="./Home.jsx" target="_blank" className={style.socialIcon}>
                <img src={images.Linkedin} alt="" className={style.footerLogo} />
              </a>
              <a href="./Home.jsx" target="_blank" className={style.socialIcon}>
                <img src={images.X} alt="" className={style.footerLogo} />
              </a>
              <a href="./Home.jsx" target="_blank" className={style.socialIcon}>
                <img src={images.YT} alt="" className={style.footerLogo} />
              </a>
            </div>
          </div>
        </div>
        <div className={style.footerContainer}>
          <img src={images.Logo_no_bg} alt="" className={style.footerLogoMain} />
        </div>
        <div className={style.footerContainer}>
          <div className={style.footerSection}>
            <div className={style.footerHeader}>FOR LATEST UPDATES</div>
            <div className={style.footerText}>
              Write your email down to get news about any upcoming activities!
            </div>
            <div className={style.footerFormContainer}>
              <form className={style.footerForm}>
                <input
                  type="text"
                  className={style.footerInput}
                  placeholder="Email address"
                />
                <button className={style.footerButton}>SUBMIT</button>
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
              <img src={images.Locn} alt="" className={style.footerLogo} />
              <div className={style.footerText}>
                FTE - The Maharaja Sayajirao University
              </div>
            </a>
          </div>
        </div>
      </div>
      <div className={style.footerCredits}>
        <p className="">© website handled by</p>
        <p className={style.footerCreditsLink}>WEB TEAM'24</p>
      </div>
    </footer>
  );
};

export default Footer;
