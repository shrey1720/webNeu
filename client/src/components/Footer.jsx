import React from "react";
import style from "../module/footer.module.css";
import images from "../assets/images";
const Footer = () => {
  return (
  <footer className={style.footer}>
        <div className={style.footer_content}>
          <div className={style.footer_container}>
            <div className={style.footer_section}>
              <div className={style.footer_header}>CONNECT WITH US</div>
              <div className={style.footer_item}>+91 9898123</div>
              <div className={style.footer_item}>xyz.nueralise@gmail.com</div>
            </div>
            <div className={style.footer_section}>
              <div className={style.footer_header}>FOLLOW US</div>
              <div className={style.footer_social}>
                <a
                  href="./Home.jsx"
                  target="_blank"
                  className={style.social_icon}
                >
                  <img src={images.IG} alt="" className={style.footer_logo} />
                </a>
                <a
                  href="./Home.jsx"
                  target="_blank"
                  className={style.social_icon}
                >
                  <img src={images.FB} alt="" className={style.footer_logo} />
                </a>
                <a
                  href="./Home.jsx"
                  target="_blank"
                  className={style.social_icon}
                >
                  <img
                    src={images.Linkedin}
                    alt=""
                    className={style.footer_logo}
                  />
                </a>
                <a
                  href="./Home.jsx"
                  target="_blank"
                  className={style.social_icon}
                >
                  <img src={images.X} alt="" className={style.footer_logo} />
                </a>
                <a
                  href="./Home.jsx"
                  target="_blank"
                  className={style.social_icon}
                >
                  <img src={images.YT} alt="" className={style.footer_logo} />
                </a>
              </div>
            </div>
          </div>
          <div className={style.footer_container}>
            <img
              src={images.Logo_no_bg}
              alt=""
              className={style.footer_logo_main}
            />
          </div>
          <div className={style.footer_container}>
            <div className={style.footer_section}>
              <div className={style.footer_header}>FOR LATEST UPDATES</div>
              <div className={style.footer_text}>
                Write your email down to get news about any upcoming activities!
              </div>
              <div className={style.footer_form_container}>
                <form className={style.footer_form}>
                  <input
                    type="text"
                    className={style.footer_input}
                    placeholder="Email address"
                  />
                  <button className={style.footer_button}>SUBMIT</button>
                </form>
              </div>
            </div>
            <div className={style.footer_section}>
              <div className={style.footer_header}>VISIT US AT</div>
              <a
                href="https://maps.app.goo.gl/maGsPTxSYLHVUrUo8"
                target="_blank"
                rel="noopener noreferrer"
                className={style.footer_visit_link}
              >
                <img src={images.Locn} alt="" className={style.footer_logo} />
                <div className={style.footer_text}>
                  FTE - The Maharaja Sayajirao University
                </div>
              </a>
            </div>
          </div>
        </div>
        <div className={style.footer_credits}>
          <p className="">© website handled by</p>
          <p className={style.footer_credits_link}>WEB TEAM'24</p>
        </div>
      </footer>

    
  );
};

export default Footer;
