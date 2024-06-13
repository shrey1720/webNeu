import React from "react";
import style from "../module/contact.module.css";
import images from "../assets/images";

const Contact = () => {
  return (
    <section id="contact">
      <h1 className={style.section-header}>Contact</h1>
      <div className={style.contact-wrapper}>
        <form id="contact-form" className={style.contact-form}>
          <div className={style.form-group}>
            <div className={style.form-control-wrapper}>
              <input
                type="text"
                className={style.form-control}
                id="name"
                placeholder="NAME"
                name="name"
                defaultValue=""
                required=""
              />
            </div>
          </div>
          <div className={style.form-group}>
            <div className={style.form-control-wrapper}>
              <input
                type="email"
                className={style.form-control}
                id="email"
                placeholder="EMAIL"
                name="email"
                defaultValue=""
                required=""
              />
            </div>
          </div>
          <textarea
            className={style.form-control}
            rows={10}
            placeholder="MESSAGE"
            name="message"
            required=""
            defaultValue={""}
          />
          <button
            className={style.send-button}
            id="submit"
            type="submit"
            value="SEND"
          >
            <div className={style.alt-send-button}>
              <span className={style.send-text}>SEND</span>
            </div>
          </button>
        </form>
        <div className={style.direct-contact-container}>
          <ul className={style.contact-list}>
            <li className={style.list-item}>
              <span className={style.contact-text}>City, State</span>
            </li>
            <li className={style.list-item}>
              <span className={style.contact-text}>
                <a href="tel:1-212-555-5555" title="Give me a call">
                  (212) 555-2368
                </a>
              </span>
            </li>
            <li className={style.list-item}>
              <span className={style.contact-text}>
                <a href="mailto:#" title="Send me an email">
                  hitmeup@gmail.com
                </a>
              </span>
            </li>
          </ul>
          <hr />
          <ul className={style.social-media-list}>
            <li>
              <a href="./Home.jsx" target="_blank" >
                <img src={images.FB} alt="Facebook" className={style.contact-icon} />
              </a>
            </li>
            <li>
              <a href="./Home.jsx" target="_blank" >
                <img src={images.YT} alt="YouTube" className={style.contact-icon} />
              </a>
            </li>
            <li>
              <a href="./Home.jsx" target="_blank" >
                <img
                  src={images.Linkedin}
                  alt="LinkedIn"
                  className={style.contact-icon}
                />
              </a>
            </li>
            <li>
              <a href="./Home.jsx" target="_blank" >
                <img src={images.IG} alt="Instagram" className={style.contact-icon} />
              </a>
            </li>
          </ul>
          <hr />
          <div className={style.copyright}>© ALL OF THE RIGHTS RESERVED</div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
