import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import styles from "../module/profile.module.css";
import images from "../assets/images";
import Button from "./Button";
import Loader from "./Loader";
import { setUser, logoutUser } from "../features/user/userSlice";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import Modal from "./Modal";
const envAccess = import.meta.env;

const Profile = ({ onClose, setIsVisible }) => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [isActive, setIsActive] = useState(false);
  const [isEditingName, setIsEditingName] = useState(false);
  const { name, email, profilePicture } = useSelector((state) => state.user);
  const [loading, setLoading] = useState(true);
  const [newsEmail, setNewsEmail] = useState("");
  const [newName, setNewName] = useState(name);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const handleDeleteAccount = () => {
    setShowDeleteModal(true);
  };

  const confirmDeleteAccount = () => {
    axios
      .delete(`${envAccess.VITE_REACT_APP_BASE_URL}users/api/v1/deleteProfile`, {
        withCredentials: true,
        headers: {
          "Content-Type": "application/json",
        },
      })
      .then((response) => {
        if (response.data.success) {
          window.location.href = "/";
        }
      })
      .catch((error) => {
        console.error("Failed to delete user account");
      })
      .finally(() => {
        setShowDeleteModal(false);
      });
  };

  const cancelDeleteAccount = () => {
    setShowDeleteModal(false);
  };

  useEffect(() => {
    axios
      .get(`${envAccess.VITE_REACT_APP_BASE_URL}users/api/v1/getProfile`, {
        withCredentials: true,
      })
      .then((response) => {
        const { name, email, profilePicture, isAdmin, _id } =
          response.data.data;
        dispatch(setUser({ name, email, profilePicture, isAdmin, _id }));
        setNewName(name);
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
      .get(`${envAccess.VITE_REACT_APP_BASE_URL}newsLetter/api/v1/getStatus`, {
        withCredentials: true,
      })
      .then((response) => {
        // console.log(response);
        setIsActive(response.data.data[0].isActive);
        setNewsEmail(response.data.data[0].email);
        // console.log(
        //   response.data.data[0].email,
        //   response.data.data[0].isActive
        // );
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
        `${envAccess.VITE_REACT_APP_BASE_URL}auth/api/v1/google/logout`,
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
        `${envAccess.VITE_REACT_APP_BASE_URL}newsletter/api/v1/updatenewsletter`,
        {},
        { withCredentials: true }
      )
      .then((res) => {
        // console.log(res);
        if (!res.data.success) {
          toast.info(res.data.message, {
            autoClose: 1500,
            closeButton: false,
          });
        } else {
          toast.success(res.data.message, {
            autoClose: 1500,
            closeButton: false,
          });
        }
      });
  };

  const handleUpdateName = () => {
    
    if (isEditingName) {
      if (name === newName) {
        toast.info("Username is already up-to-date", {
          autoClose: 1500,
          closeButton: false,
        });
        setIsEditingName(false);
        return;
      }
      axios
        .put(
          `${envAccess.VITE_REACT_APP_BASE_URL}users/api/v1/updateProfile`,
          { name: newName },
          { withCredentials: true }
        )
        .then((response) => {
          if (response.data.success) {
            const { email, profilePicture, isAdmin, _id } = response.data.data;
            dispatch(
              setUser({ name: newName, email, profilePicture, isAdmin, _id })
            );
            toast.success("Username updated successfully", {
              autoClose: 1500,
              closeButton: false,
            });
            setIsEditingName(false);
          }
        })
        .catch((error) => {
          console.error("Failed to update username");
        });
    } else {
      setIsEditingName(true);
    }
  };

  if (loading) {
    return <Loader />;
  }
  return (
    <div className={styles.container}>
      <ToastContainer />
      {showDeleteModal && (
        <Modal
          title="Delete Account"
          message="Are you sure you want to delete your account?"
          onConfirm={confirmDeleteAccount}
          onCancel={cancelDeleteAccount}
        />
      )}
      <div className={styles.wrapper}>
        <div className={styles.avatarUpload}>
          <div className={styles.avatarPreview}>
            <div id="imagePreview">
              <img
                src={profilePicture || images.Logo_color}
                className={`${styles.photo}`}
                alt="profile"
                loading="lazy"
              />
            </div>
          </div>
        </div>
        <div className={styles.formContainer}>
          <div className={`${styles.passwordUser}`}>
            <div
              className={styles.inputField}
              style={{
                borderBottom: isEditingName ? "2px solid white" : "",
              }}
            >
              <input
                type="text"
                required
                value={newName}
                readOnly={!isEditingName}
                onChange={(e) => setNewName(e.target.value)}
                style={{
                  cursor: isEditingName ? "text" : "default",
                  color: isEditingName ? "white" : "",
                }}
              />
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
          {/* <p>To start the Newsletter click here and add email</p>
          <button onClick={handleRedirectAndScroll} className="button">
            Subscribe
          </button> */}
          <div className={styles.tab}>
            <input
              type="checkbox"
              name="accordion"
              id="chck2"
              className={styles.accordianInput}
            />
            <label className={styles.tabLabel} htmlFor="chck2">
              Newsletter
            </label>
            <div className={styles.tabContent}>
              {!newsEmail && (
                <p>
                  Stay updated with our latest news and updates! Add your email
                  to start receiving our newsletter service. Click the button
                  below to subscribe
                </p>
              )}
              {newsEmail && (
                <div className={`${styles.news}`}>
                  <div className={`${styles.newsletter}`}>
                    {/* <label className={styles.uiswitch}>
                      <input
                        type="checkbox"
                        checked={isActive}
                        onChange={handleToggle}
                      />
                      <div className={styles.slider}>
                        <div className={styles.circle}></div>
                      </div>
                    </label> */}
                    <label className={styles.switch}>
                      <input
                        defaultChecked=""
                        type="checkbox"
                        checked={isActive}
                        onChange={handleToggle}
                      />
                      <div className={styles.slider}>
                        <div className={styles.circle}>
                          <svg
                            className={styles.cross}
                            xmlSpace="preserve"
                            style={{ enableBackground: "new 0 0 512 512" }}
                            viewBox="0 0 365.696 365.696"
                            y={0}
                            x={0}
                            height={6}
                            width={6}
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            version="1.1"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g>
                              <path
                                data-original="#000000"
                                fill="currentColor"
                                d="M243.188 182.86 356.32 69.726c12.5-12.5 12.5-32.766 0-45.247L341.238 9.398c-12.504-12.503-32.77-12.503-45.25 0L182.86 122.528 69.727 9.374c-12.5-12.5-32.766-12.5-45.247 0L9.375 24.457c-12.5 12.504-12.5 32.77 0 45.25l113.152 113.152L9.398 295.99c-12.503 12.503-12.503 32.769 0 45.25L24.48 356.32c12.5 12.5 32.766 12.5 45.247 0l113.132-113.132L295.99 356.32c12.503 12.5 32.769 12.5 45.25 0l15.081-15.082c12.5-12.504 12.5-32.77 0-45.25zm0 0"
                              />
                            </g>
                          </svg>
                          <svg
                            className={styles.checkmark}
                            xmlSpace="preserve"
                            style={{ enableBackground: "new 0 0 512 512" }}
                            viewBox="0 0 24 24"
                            y={0}
                            x={0}
                            height={10}
                            width={10}
                            xmlnsXlink="http://www.w3.org/1999/xlink"
                            version="1.1"
                            xmlns="http://www.w3.org/2000/svg"
                          >
                            <g>
                              <path
                                className=""
                                data-original="#000000"
                                fill="currentColor"
                                d="M9.707 19.121a.997.997 0 0 1-1.414 0l-5.646-5.647a1.5 1.5 0 0 1 0-2.121l.707-.707a1.5 1.5 0 0 1 2.121 0L9 14.171l9.525-9.525a1.5 1.5 0 0 1 2.121 0l.707.707a1.5 1.5 0 0 1 0 2.121z"
                              />
                            </g>
                          </svg>
                        </div>
                      </div>
                    </label>

                    <label className={styles.email}>{newsEmail}</label>
                  </div>
                </div>
              )}

              <div className={styles.btncntr}>
                <div onClick={handleRedirectAndScroll}>
                  <Button> {newsEmail ? "Update" : "Subscribe"}</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.btnContainer}>
          <div className={styles.button} onClick={handleUpdateName}>
            <Button>{isEditingName ? "Save" : "Update"}</Button>
          </div>
          <div className={`${styles.button}`} onClick={handleDeleteAccount}>
            <Button>Delete</Button>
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
