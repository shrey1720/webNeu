import React from "react";
import "./contact.css";
import images from "../assets/images";

const Contact = () => {
  return (
    <section id="contact">
      <h1 className="section-header">Contact</h1>
      <div className="contact-wrapper">
        <form id="contact-form" className="contact-form">
          <div className="form-group">
            <div className="form-control-wrapper">
              <input
                type="text"
                className="form-control"
                id="name"
                placeholder="NAME"
                name="name"
                defaultValue=""
                required=""
              />
            </div>
          </div>
          <div className="form-group">
            <div className="form-control-wrapper">
              <input
                type="email"
                className="form-control"
                id="email"
                placeholder="EMAIL"
                name="email"
                defaultValue=""
                required=""
              />
            </div>
          </div>
          <textarea
            className="form-control"
            rows={10}
            placeholder="MESSAGE"
            name="message"
            required=""
            defaultValue={""}
          />
          <button
            className="send-button"
            id="submit"
            type="submit"
            value="SEND"
          >
            <div className="alt-send-button">
              <span className="send-text">SEND</span>
            </div>
          </button>
        </form>
        <div className="direct-contact-container">
          <ul className="contact-list">
            <li className="list-item">
              <span className="contact-text">City, State</span>
            </li>
            <li className="list-item">
              <span className="contact-text">
                <a href="tel:1-212-555-5555" title="Give me a call">
                  (212) 555-2368
                </a>
              </span>
            </li>
            <li className="list-item">
              <span className="contact-text">
                <a href="mailto:#" title="Send me an email">
                  hitmeup@gmail.com
                </a>
              </span>
            </li>
          </ul>
          <hr />
          <ul className="social-media-list">
            <li>
              <a href="./Home.jsx" target="_blank" className="">
                <img src={images.FB} alt="Facebook" className="contact-icon" />
              </a>
            </li>
            <li>
              <a href="./Home.jsx" target="_blank" className="">
                <img src={images.YT} alt="YouTube" className="contact-icon" />
              </a>
            </li>
            <li>
              <a href="./Home.jsx" target="_blank" className="">
                <img
                  src={images.Linkedin}
                  alt="LinkedIn"
                  className="contact-icon"
                />
              </a>
            </li>
            <li>
              <a href="./Home.jsx" target="_blank" className="">
                <img src={images.IG} alt="Instagram" className="contact-icon" />
              </a>
            </li>
          </ul>
          <hr />
          <div className="copyright">© ALL OF THE RIGHTS RESERVED</div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
