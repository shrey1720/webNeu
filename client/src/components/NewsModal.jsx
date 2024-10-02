// src/components/NewsModal.js
import React from "react";
import styles from "../module/newsmodel.module.css";

const NewsModal = ({  onClose }) => {
    const news = [ "mann", "kann", "pann"];

  return (
    <div className={styles.modalOverlay} onClick={onClose}>
      <div
        className={styles.modalContainer}
        onClick={(e) => e.stopPropagation()}
      >
        <button className={styles.closeButton} onClick={onClose}>
          &times;
        </button>
        <h2 className={styles.modalTitle}>
          You can subscribe to the newsletter from the profile section.
        </h2>
      </div>
    </div>
  );
};

export default NewsModal;
