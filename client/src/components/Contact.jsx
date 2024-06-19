import React from "react";
import style from "../module/contact.module.css";
import images from "../assets/images";

const Contact = () => {
  return (
    <section id="contact" className={style.contactBody}>
      <h1 className={style.sectionHeader}>Contact</h1>
      <div className={style.contactWrapper}>
        <form id="contact-form" className={style.contactForm}>
          <div className={style.formGroup}>
            <div className={style.formControlWrapper}>
              <input
                type="text"
                className={style.formControl}
                id="name"
                placeholder="NAME"
                name="name"
                defaultValue=""
                required=""
              />
            </div>
          </div>
          <div className={style.formGroup}>
            <div className={style.formControlWrapper}>
              <input
                type="email"
                className={style.formControl}
                id="email"
                placeholder="EMAIL"
                name="email"
                defaultValue=""
                required=""
              />
            </div>
          </div>
          <textarea
            className={style.formControl}
            rows={10}
            placeholder="MESSAGE"
            name="message"
            required=""
            defaultValue={""}
          />
          <button
            className={style.sendButton}
            id="submit"
            type="submit"
            value="SEND"
          >
            SEND
          </button>
        </form>
        <div className={style.directContactContainer}>
          <ul className={style.contactList}>
            <li className={style.listItem}>
              <span className={style.contactText}>City, State</span>
            </li>
            <li className={style.listItem}>
              <span className={style.contactText}>
                <a href="tel:1-212-555-5555" title="Give me a call">
                  (212) 555-2368
                </a>
              </span>
            </li>
            <li className={style.listItem}>
              <span className={style.contactText}>
                <a href="mailto:#" title="Send me an email">
                  hitmeup@gmail.com
                </a>
              </span>
            </li>
          </ul>
          <hr />
          <ul className={style.socialMediaList}>
            <li>
              <a href="./Home.jsx" target="_blank">
                <img
                  src={images.FB}
                  alt="Facebook"
                  className={style.contactIcon}
                />
              </a>
            </li>
            <li>
              <a href="./Home.jsx" target="_blank">
                <img
                  src={images.YT}
                  alt="YouTube"
                  className={style.contactIcon}
                />
              </a>
            </li>
            <li>
              <a href="./Home.jsx" target="_blank">
                <img
                  src={images.Linkedin}
                  alt="LinkedIn"
                  className={style.contactIcon}
                />
              </a>
            </li>
            <li>
              <a href="./Home.jsx" target="_blank">
                <img
                  src={images.IG}
                  alt="Instagram"
                  className={style.contactIcon}
                />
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
