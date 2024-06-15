import React from "react";
import style from "../module/contact.module.css";
import images from "../assets/images";

const Contact = () => {
  return (
    <section id="contact" className={style.contact_body}>
      <h1 className={style.section_header}>Contact</h1>
      <div className={style.contact_wrapper}>
        <form id="contact-form" className={style.contact_form}>
          <div className={style.form_group}>
            <div className={style.form_control_wrapper}>
              <input
                type="text"
                className={style.form_control}
                id="name"
                placeholder="NAME"
                name="name"
                defaultValue=""
                required=""
              />
            </div>
          </div>
          <div className={style.form_group}>
            <div className={style.form_control_wrapper}>
              <input
                type="email"
                className={style.form_control}
                id="email"
                placeholder="EMAIL"
                name="email"
                defaultValue=""
                required=""
              />
            </div>
          </div>
          <textarea
            className={style.form_control}
            rows={10}
            placeholder="MESSAGE"
            name="message"
            required=""
            defaultValue={""}
          />
          <button
            className={style.send_button}
            id="submit"
            type="submit"
            value="SEND"
          >
            SEND
          </button>
        </form>
        <div className={style.direct_contact_container}>
          <ul className={style.contact_list}>
            <li className={style.list_item}>
              <span className={style.contact_text}>City, State</span>
            </li>
            <li className={style.list_item}>
              <span className={style.contact_text}>
                <a href="tel:1-212-555-5555" title="Give me a call">
                  (212) 555-2368
                </a>
              </span>
            </li>
            <li className={style.list_item}>
              <span className={style.contact_text}>
                <a href="mailto:#" title="Send me an email">
                  hitmeup@gmail.com
                </a>
              </span>
            </li>
          </ul>
          <hr />
          <ul className={style.social_media_list}>
            <li>
              <a href="./Home.jsx" target="_blank">
                <img
                  src={images.FB}
                  alt="Facebook"
                  className={style.contact_icon}
                />
              </a>
            </li>
            <li>
              <a href="./Home.jsx" target="_blank">
                <img
                  src={images.YT}
                  alt="YouTube"
                  className={style.contact_icon}
                />
              </a>
            </li>
            <li>
              <a href="./Home.jsx" target="_blank">
                <img
                  src={images.Linkedin}
                  alt="LinkedIn"
                  className={style.contact_icon}
                />
              </a>
            </li>
            <li>
              <a href="./Home.jsx" target="_blank">
                <img
                  src={images.IG}
                  alt="Instagram"
                  className={style.contact_icon}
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
