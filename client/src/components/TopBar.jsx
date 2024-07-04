import React from "react";
import style from "../module/topbar.module.css";
import images from "../assets/images";
import { FaCircleUser } from "react-icons/fa6";

const TopBar = () => {
  const setDarkMode = () => {
    document.querySelector("body").setAttribute("data-theme", "dark");
    localStorage.setItem("selectedTheme", "dark");
  };
  const setLightMode = () => {
    document.querySelector("body").setAttribute("data-theme", "light");
    localStorage.setItem("selectedTheme", "light");
  };

  const selectedTheme = localStorage.getItem("selectedTheme");
  if (selectedTheme === "light") setLightMode();
  const toggleTheme = (e) => {
    if (e.target.checked) setDarkMode();
    else setLightMode();
  };
  return (
    <div className={style.topbarContainer}>
      <img src={images.Favicon} alt="" className={style.webLogo} />
      {/* <Navbar/> */}
      <div className={style.rightComponent}>
        <label className={style.uiswitch}>
          <input
            type="checkbox"
            defaultChecked={selectedTheme === "dark"}
            onChange={toggleTheme}
          />
          <div className={style.slider}>
            <div className={style.circle}></div>
          </div>
        </label>

        <FaCircleUser color="white" className={style.profile} />
      </div>
    </div>
  );
};

export default TopBar;
