import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import styles from "../module/profile.module.css";
import images from "../assets/images";
import Button from "./Button";
import Loader from "./Loader";
import { setUser, logoutUser } from "../features/user/userSlice";
import { useNavigate } from "react-router-dom";
import {toast, ToastContainer} from "react-toastify";

const Profile = ({ onClose, setIsVisible }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isActive, setIsActive] = useState(false);
  const { name, email, profilePicture } = useSelector((state) => state.user);
  const [loading, setLoading] = useState(true);

  const handleDeleteAccount = () => {
    axios
      .delete(`${process.env.REACT_APP_BASE_URL}users/api/v1/deleteProfile`, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        console.log(response);
        if (response.data.success) {
          window.location.href = "/";
        }
      })
      .catch((error) => {
        console.error("Failed to delete user account");
      });
  };

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BASE_URL}users/api/v1/getProfile`, {
        withCredentials: true,
      })
      .then((response) => {
        const { name, email, profilePicture, isAdmin, _id } =
          response.data.data;
        dispatch(setUser({ name, email, profilePicture, isAdmin, _id }));
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        console.error("Failed to fetch user details");
        setLoading(false);
      });
  }, [dispatch]);

  useEffect(() => {
    axios
      .get(`${process.env.REACT_APP_BASE_URL}newsLetter/api/v1/getStatus`, {
        withCredentials: true,
      })
      .then((response) => {
        console.log(response);
        setIsActive(response.data.data);
        setLoading(false);
      })
      .catch((error) => {
        console.error(error);
        console.error("Failed to fetch newsletter status");
        setLoading(false);
      });
  }, [dispatch]);

  const handleLogout = () => {
    axios
      .post(
        `${process.env.REACT_APP_BASE_URL}auth/api/v1/google/logout`,
        {},
        { withCredentials: true }
      )
      .then((response) => {
        if (response.data.success) {
          window.location.href = "/auth/login";
          dispatch(logoutUser());
        }
      })
      .catch((error) => {
        console.error(error);
      });
  };

  const handleRedirectAndScroll = () => {
    navigate("/");
    onClose(true);
    setIsVisible(false);
    setTimeout(() => {
      const footerElement = document.getElementById("footer");
      if (footerElement) {
        footerElement.scrollIntoView({ behavior: "smooth" });
      }
    }, 100);
  };

  const handleToggle = async () => {
    setIsActive(!isActive);
    axios
      .put(
        `${process.env.REACT_APP_BASE_URL}newsletter/api/v1/updatenewsletter`,
        {},
        { withCredentials: true }
      )
      .then((res) => {
        console.log(res);
        if (!res.data.success) {
           toast.info(res.data.message, {
            autoClose: 1500,
            closeButton: false,
          })
        }
        else{
          toast.success(res.data.message,{
            autoClose:1500,
            closeButton:false,
          })
        }
      });
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <div className={styles.container}>
      <ToastContainer />
      <div className={styles.wrapper}>
        <div className={styles.avatarUpload}>
          <div className={styles.avatarPreview}>
            <div id="imagePreview">
              <img
                src={profilePicture || images.Logo_color}
                className={`${styles.photo}`}
                alt=""
              />
            </div>
          </div>
        </div>
        <div className={styles.formContainer}>
          <div className={`${styles.passwordUser}`}>
            <div className={styles.inputField}>
              <input type="text" required value={name} readOnly />
              <label>UserName</label>
            </div>
            {email && (
              <div className={styles.inputField}>
                <input type="text" required value={email} readOnly />
                <label>EmailId</label>
              </div>
            )}
          </div>
        </div>
      </div>
      <div className={styles.wrapper}>
        <div className={styles.tabs}>
          <p>To start the Newsletter click here and add email</p>
          <button onClick={handleRedirectAndScroll} className="button">
            Subscribe
          </button>
          <div className={styles.tab}>
            <input
              type="checkbox"
              name="accordion"
              id="chck2"
              className={styles.accordianInput}
            />
            <label className={styles.tabLabel} htmlFor="chck2">
              Keep In Touch
            </label>
            <div className={styles.tabContent}>
              <div className={`${styles.news}`}>
                <div className={`${styles.newsletter}`}>
                  <label className={styles.uiswitch}>
                    <input
                      type="checkbox"
                      checked={isActive}
                      onChange={handleToggle}
                    />
                    <div className={styles.slider}>
                      <div className={styles.circle}></div>
                    </div>
                  </label>
                  <label className={``} htmlFor="notifications-blog">
                    Newsletter
                  </label>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.btnContainer}>
          <div className={styles.button} type="submit">
            <Button>Save</Button>
          </div>
          <div className={`${styles.button}`} onClick={handleDeleteAccount}>
            <Button>Delete Account</Button>
          </div>
          <div className={styles.button} onClick={handleLogout}>
            <Button>Logout</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
