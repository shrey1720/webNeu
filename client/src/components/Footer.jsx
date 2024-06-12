import React from "react";
import "./footer.css";
import images from "../assets/images";
const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-container">
          <div className="footer-section">
            <div className="footer-header">CONNECT WITH US</div>
            <div className="footer-item">+91 9898123</div>
            <div className="footer-item">xyz.nueralise@gmail.com</div>
          </div>
          <div className="footer-section">
            <div className="footer-header">FOLLOW US</div>
            <div className="footer-social">
              <a href="./Home.jsx" target="_blank" className="social-icon">
                <img src={images.IG} alt="" className="footer-logo" />
              </a>
              <a href="./Home.jsx" target="_blank" className="social-icon">
                <img src={images.FB} alt="" className="footer-logo" />
              </a>
              <a href="./Home.jsx" target="_blank" className="social-icon">
                <img src={images.Linkedin} alt="" className="footer-logo" />
              </a>
              <a href="./Home.jsx" target="_blank" className="social-icon">
                <img src={images.X} alt="" className="footer-logo" />
              </a>
              <a href="./Home.jsx" target="_blank" className="social-icon">
                <img src={images.YT} alt="" className="footer-logo" />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-container">
          <img src={images.Logo_no_bg} alt="" className="footer-logo-main" />
        </div>
        <div className="footer-container">
          <div className="footer-section">
            <div className="footer-header">FOR LATEST UPDATES</div>
            <div className="footer-text">
              Write your email down to get news about any upcoming activities!
            </div>
            <div className="footer-form-container">
              <form className="footer-form">
                <input
                  type="text"
                  className="footer-input"
                  placeholder="Email address"
                />
                <button className="footer-button">SUBMIT</button>
              </form>
            </div>
          </div>
          <div className="footer-section">
            <div className="footer-header">VISIT US AT</div>
            <a
              href="https://maps.app.goo.gl/maGsPTxSYLHVUrUo8"
              target="_blank"
              rel="noopener noreferrer"
              className="footer-visit-link"
            >
              <img src={images.Locn} alt="" className="footer-logo" />
              <div className="footer-text">
                FTE - The Maharaja Sayajirao University
              </div>
            </a>
          </div>
        </div>
      </div>
      <div className="footer-credits">
        <p className="">© website handled by</p>
        <p className="footer-credits-link">WEB TEAM'24</p>
      </div>
    </footer>
  );
};

export default Footer;
