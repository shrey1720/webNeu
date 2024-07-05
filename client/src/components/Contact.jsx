import React from "react";
import style from "../module/contact.module.css";
import { Link } from "react-router-dom";
import { IoLogoFacebook } from "react-icons/io";
import { IoLogoInstagram } from "react-icons/io";
import { IoLogoLinkedin } from "react-icons/io";
import { FaXTwitter } from "react-icons/fa6";
import { FaSquareGithub } from "react-icons/fa6";
const Contact = () => {
  return (
    <section id="contact" className={style.contactBody}>
      <h1 className={style.sectionHeader}>Contact1</h1>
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
            <Link to="/" target="_blank" className={style.socialIcon}>
              <FaSquareGithub size={35} />
            </Link>
            </li>
            <li>
            <Link to="/" target="_blank" className={style.socialIcon}>
              <IoLogoFacebook size={35} />
            </Link>
            </li>
            <li>
            <Link to="/" target="_blank" className={style.socialIcon}>
              <IoLogoInstagram size={35} />
            </Link>
            </li>
            <li>
            <Link to="/" target="_blank" className={style.socialIcon}>
              <IoLogoLinkedin size={35} />
            </Link>
            </li>
            <li>
            <Link to="/" target="_blank" className={style.socialIcon}>
              <FaXTwitter size={35} />
            </Link>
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
