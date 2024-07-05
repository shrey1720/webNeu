import React, { useState, useEffect } from "react";
import style from "../module/topbar.module.css";
import images from "../assets/images";
import { FaCircleUser } from "react-icons/fa6";
import { FaSignInAlt } from "react-icons/fa";
import Profile from "./Profile";
import { Link,useLocation } from "react-router-dom";
import Navbar from "./Navbar";

const TopBar = () => {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
    const location = useLocation();

  useEffect(() => {
    // const user = localStorage.getItem("user");
    // if (user) {
    //   setIsLoggedIn(true);
    // }
    // setIsLoggedIn(true);
    setIsLoggedIn(false);
  }, []);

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

  const toggleProfileModal = () => {
    setIsProfileOpen(!isProfileOpen);
  };

  return (
    <div className={style.topbarContainer}>
      <Link to="/home">
        <img src={images.Logo_color} alt="" className={style.webLogo} />
      </Link>
      {location.pathname !== "/" &&
        location.pathname !== "/home" &&
        location.pathname !== "/admin/events" &&
        location.pathname !== "/admin/resources" &&
        location.pathname !==
          "/admin/teams" &&
        location.pathname !==
          "/admin/approve" &&(
            <div className={style.navCon}>
              <Navbar />
            </div>
          )}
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

        {isLoggedIn ? (
          <FaCircleUser
            color="white"
            className={style.profile}
            onClick={toggleProfileModal}
          />
        ) : (
          <Link to="/auth/login">
            <FaSignInAlt color="white" className={style.profile} />
          </Link>
        )}
      </div>
      {isProfileOpen && <Profile onClose={toggleProfileModal} />}
    </div>
  );
};

export default TopBar;
