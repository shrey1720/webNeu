import React, { useEffect, useState } from "react";
import styles from "../module/topbar.module.css";
import images from "../assets/images";
import { FaCircleUser } from "react-icons/fa6";
import { Link, useLocation } from "react-router-dom";
import Navbar from "./Navbar";
import { RiMenu3Fill, RiCloseFill } from "react-icons/ri";
import { MdLogin } from "react-icons/md";
import Profile from "./Profile";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { setUser } from "../features/user/userSlice";
import NewsModal from "./NewsModal";
const envAccess = import.meta.env;

const TopBar = ({ setIsVisible }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [loading, setLoading] = useState(true);
  const [windowWidth, setWindowWidth] = useState(window.innerWidth);
  const [isChecked, setIsChecked] = useState(false);
  const dispatch = useDispatch();
  const [newsModal, setNewsModal] = useState(false);
  const { profilePicture, isLoggedIn, authType } = useSelector(
    (state) => state.user
  );

  const location = useLocation();
  // if (authType === "linkedin") {
  //   // window.location.reload();
  // }
  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await axios.get(
          `${envAccess.VITE_REACT_APP_BASE_URL}users/api/v1/getProfile`,
          {
            withCredentials: true,
          }
        );

        const { name, email, profilePicture, isAdmin, authType, _id } =
          response?.data?.data;

        dispatch(
          setUser({ name, email, profilePicture, isAdmin, authType, _id })
        );

        setLoading(false);
      } catch (error) {
        console.error("Failed to fetch user details", error);
        setLoading(false);
      }
    };

    fetchUserProfile();

    // setLoading(false);
  }, [dispatch]);
  useEffect(() => {
    const fetchNews = async () => {
      try {
        const response = await axios.get(
          `${envAccess.VITE_REACT_APP_BASE_URL}newsletter/api/v1/getStatus`,
          {
            withCredentials: true,
          }
        );

        if (!response?.data?.data[0]) {
           setTimeout(() => {
             setNewsModal(true);
           }, 10000);
            return;
        }
        const isActive = response?.data?.data[0].isActive;

        if (!isActive) {
          setTimeout(() => {
            setNewsModal(true);
          }, 10000); // Delay of 10 seconds
        }
      } catch (error) {
        console.error("Failed to fetch news", error);
      }
    };

    fetchNews();
  }, []);

  useEffect(() => {
    const selectedTheme = localStorage.getItem("selectedTheme");
    // console.log(selectedTheme);
    if (selectedTheme === null || selectedTheme === "dark") {
      setDarkMode();
    } else {
      setLightMode();
    }
    setIsDarkMode(selectedTheme === null || selectedTheme === "dark");
  }, []);

  useEffect(() => {
    const handleResize = () => {
      setWindowWidth(window.innerWidth);
    };

    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const closeNav = () => {
    setIsOpen(false);
  };

  const setDarkMode = () => {
    document.querySelector("body").setAttribute("data-theme", "dark");
    localStorage.setItem("selectedTheme", "dark");
    setIsDarkMode(true);
  };

  const setLightMode = () => {
    document.querySelector("body").setAttribute("data-theme", "light");
    localStorage.setItem("selectedTheme", "light");
    setIsDarkMode(false);
  };

  const toggleTheme = (e) => {
    if (e.target.checked) setDarkMode();
    else setLightMode();
  };

  const navItems = [
    { path: "/events", label: "Events" },
    { path: "/about", label: "About" },
    { path: "/team", label: "Team" },
    { path: "/contact", label: "Contact" },
  ];

  const resourcesItems = [
    { path: "/resources/link", label: "Links" },
    { path: "/resources/pdf", label: "PDFs" },
    { path: "/resources/sandbox", label: "SandBox" },
  ];

  const handleProfileClick = () => {
    setIsModalOpen(true);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
  };

  const handleOutsideClick = (e) => {
    if (e.target.className === styles.modalOverlay) {
      setIsModalOpen(false);
    }
  };

  const handleMenuToggle = () => {
    setIsOpen((prevIsOpen) => !prevIsOpen);
  };

  const handleCheckboxChange = (e) => {
    if (
      location.pathname === "/resources/link" ||
      location.pathname === "/resources/pdf" ||
      location.pathname === "/resources/sandbox"
    ) {
      setIsChecked(true);
    } else {
      setIsChecked(e.target.checked);
    }
  };

  return (
    <div
      className={`${styles.topbarContainer} ${
        windowWidth <= 1024 && isOpen ? styles.bg : ""
      }`}
    >
      <div className={styles.logocntr}>
        <Link to="/">
          <img
            src={images.Logo_color}
            alt="Logo"
            loading="lazy"
            className={styles.webLogo}
          />
        </Link>
      </div>
      {location.pathname !== "/" &&
        location.pathname !== "/home" &&
        location.pathname !== "/admin" &&
        location.pathname !== "/admin/events" &&
        location.pathname !== "/admin/resources" &&
        location.pathname !== "/admin/teams" &&
        location.pathname !== "/auth/login" &&
        location.pathname !== "/admin/approve" &&
        location.pathname !== "/admin/user" &&
        location.pathname !== "/admin/feedback" &&
        location.pathname !== "/admin/newsletter" && <Navbar />}

      {windowWidth > 1024 ? (
        <div className={styles.rightComponent}>
          <label className={styles.uiswitch}>
            <input
              type="checkbox"
              checked={isDarkMode}
              onChange={toggleTheme}
            />
            <div className={styles.slider}>
              <div className={styles.circle}></div>
            </div>
          </label>

          {isLoggedIn ? (
            <div onClick={handleProfileClick}>
              {!profilePicture ? (
                <FaCircleUser className={styles.profile} />
              ) : (
                <img
                  src={profilePicture}
                  alt="profile"
                  loading="lazy"
                  className={styles.profile}
                />
              )}
            </div>
          ) : (
            <Link to="/auth/login">
              <MdLogin className={styles.profile} />
            </Link>
          )}
        </div>
      ) : (
        <div className={styles.rightComponent}>
          <label className={styles.uiswitch}>
            <input
              type="checkbox"
              checked={isDarkMode}
              onChange={toggleTheme}
            />
            <div className={styles.slider}>
              <div className={styles.circle}></div>
            </div>
          </label>

          <div className={styles.outer}>
            <nav className={isOpen ? styles.active : ""}>
              <ul>
                {navItems.map((item) => (
                  <li
                    key={item.path}
                    onClick={closeNav}
                    className={
                      location.pathname === item.path
                        ? styles.activeNavItem
                        : ""
                    }
                  >
                    <Link to={item.path}>{item.label}</Link>
                  </li>
                ))}
                <li>
                  <div className={styles.tab}>
                    <input
                      type="checkbox"
                      name="accordion"
                      id="chck1"
                      className={styles.accordianInput}
                      checked={isChecked}
                      onChange={handleCheckboxChange}
                    />
                    <label className={styles.tabLabel} htmlFor="chck1">
                      Resources
                    </label>
                    <div className={styles.tabContent}>
                      {resourcesItems.map((item) => (
                        <Link
                          key={item.path}
                          to={item.path}
                          onClick={closeNav}
                          className={
                            location.pathname === item.path
                              ? styles.activeNavItem
                              : ""
                          }
                        >
                          <p>{item.label}</p>
                        </Link>
                      ))}
                    </div>
                  </div>
                </li>
                <li onClick={closeNav}>
                  {isLoggedIn ? (
                    <Link onClick={handleProfileClick}>Profile</Link>
                  ) : (
                    <Link to="/auth/login">Login</Link>
                  )}
                </li>
              </ul>
            </nav>
            <div className={styles.menuToggle} onClick={handleMenuToggle}>
              {isOpen ? <RiCloseFill /> : <RiMenu3Fill />}
            </div>
          </div>
        </div>
      )}
      {newsModal && (
        <NewsModal  onClose={() => setNewsModal(false)} />
      )}

      {isModalOpen && (
        <div className={styles.modalOverlay} onClick={handleOutsideClick}>
          <div className={styles.modalContainer}>
            <Profile onClose={handleCloseModal} setIsVisible={setIsVisible} />
          </div>
        </div>
      )}
    </div>
  );
};

export default TopBar;
