import React from "react";
import styles from "../module/profile.module.css";
import images from "../assets/images";
import Button from "./Button";
import { FaEdit } from "react-icons/fa";
const Profile = () => {
  return (
    <div className={styles.container}>
      {/* <button className={styles.closeButton} onClick={onClose}>
        &times;
      </button> */}

      <div className={styles.wrapper}>
        <div className={styles.avatarUpload}>
          <div className={styles.avatarEdit}>
            <input type="file" id="imageUpload" accept=".png, .jpg, .jpeg" />
            <label htmlFor="imageUpload">
              <FaEdit className={styles.pen} />
            </label>
          </div>
          <div className={styles.avatarPreview}>
            <div id="imagePreview">
              <img
                src={images.Logo_color}
                className={`${styles.photo}`}
                alt=""
              />
            </div>
          </div>
        </div>
        <div className={styles.formContainer}>
          <div className={`${styles.passwordUser}`}>
            <div className={styles.inputField}>
              <input type="text" required value={"shubh21"} />
              <label>UserName</label>
            </div>
            <div className={styles.inputField}>
              <input type="text" required value={"shubhdoshi21@gmail.com"} />
              <label>EmailId</label>
            </div>
          </div>
        </div>
      </div>
      <div className={styles.wrapper}>
        <div className={styles.tabs}>
          <div className={styles.tab}>
            <input
              type="checkbox"
              name="accordion"
              id="chck1"
              className={styles.accordianInput}
            />
            <label className={styles.tabLabel} htmlFor="chck1">
              Change Password
            </label>
            <div className={styles.tabContent}>
              <div className={`${styles.password}`}>
                <div className={styles.inputField}>
                  <input type="password" required />
                  <label>Current Password</label>
                </div>
                <div className={styles.inputField}>
                  <input type="password" required />
                  <label>New Password</label>
                </div>
                <div className={styles.inputField}>
                  <input type="password" required />
                  <label>Confirm Password</label>
                </div>
              </div>
            </div>
          </div>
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
                <div className={``}>
                  <input
                    type="checkbox"
                    className={`${styles.check}`}
                    id="notifications-blog"
                    defaultChecked=""
                  />
                  <label className={``} htmlFor="notifications-blog">
                    Blog posts
                  </label>
                </div>
                <div className={``}>
                  <input
                    type="checkbox"
                    className={`${styles.check}`}
                    id="notifications-news"
                    defaultChecked=""
                  />
                  <label className={``} htmlFor="notifications-news">
                    Newsletter
                  </label>
                </div>
                <div className={``}>
                  <input
                    type="checkbox"
                    className={`${styles.check}`}
                    id="notifications-offers"
                    defaultChecked=""
                  />
                  <label className={``} htmlFor="notifications-offers">
                    Personal Offers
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
          <div className={`${styles.button}`}>
            <Button>Delete Account</Button>
          </div>
          <div className={styles.button}>
            <Button>Logout</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
