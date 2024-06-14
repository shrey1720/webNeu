import React from "react";
import styles from "../module/profile.module.css";
import images from "../assets/images";

const Profile = () => {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.row}>
          <img src={images.Logo_color} className={`${styles.photo}`} alt="" />
          <div className={`${styles.information}`}>
            <div
              className={`${styles["text-center"]} ${styles["text-sm-left"]}`}
            >
              <h4 className={`${styles["info-text"]}`}>John Smith</h4>
              <p className={styles["info-text"]}>@johnny.s</p>
              <div className={`${styles["text-muted"]} ${styles["info-text"]}`}>
                <small>Last seen 2 hours ago</small>
              </div>
              <div className={styles["info-text"]}>
                <button
                  className={`${styles.btn} ${styles["btn-primary"]}`}
                  type="button"
                >
                  <span>Change Photo</span>
                </button>
              </div>
            </div>
            <div
              className={`${styles["text-center"]} ${styles["text-sm-right"]}`}
            >
              <span className={`${styles.badge} ${styles["badge-secondary"]}`}>
                administrator
              </span>
              <div className={styles["text-muted"]}>
                <small>Joined 09 Dec 2017</small>
              </div>
            </div>
          </div>
        </div>
        <form className={styles.form}>
          <div className={styles.form_container}>
            <div className={`${styles.password}`}>
              <b>Change Password</b>
              <div className={styles.input_field}>
                <input type="password" required />
                <label>Current Password</label>
              </div>
              <div className={styles.input_field}>
                <input type="password" required />
                <label>New Password</label>
              </div>
              <div className={styles.input_field}>
                <input type="password" required />
                <label>Confirm Password</label>
              </div>
            </div>
            <div className={`${styles.news}`}>
              <b>Keeping in Touch</b>
              <label>Email Notifications</label>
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
          <div className={styles.btn_container}>
            <div
              className={`${styles.col} ${styles["d-flex"]} ${styles["justify-content-end"]}`}
            >
              <button
                className={`${styles.btn} ${styles["btn-primary"]}`}
                type="submit"
              >
                Save Changes
              </button>
            </div>
            <div className={styles["card-body"]}>
              <button
                className={`${styles.btn} ${styles["btn-block"]} ${styles["btn-secondary"]}`}
              >
                <span>Logout</span>
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Profile;
