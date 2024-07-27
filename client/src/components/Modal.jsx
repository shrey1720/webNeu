import React from "react";
import styles from "../module/modal.module.css";
import Button from "./Button";

const Modal = ({ title, message, onConfirm, onCancel }) => {
  return (
    <div className={styles.modalOverlay}>
      <div className={styles.modal}>
        <h2>{title}</h2>
        <p>{message}</p>
        <div className={styles.btnContainer}>
          <div className={styles.button} onClick={onCancel}>
            <Button>Cancel</Button>
          </div>
          <div className={styles.button} onClick={onConfirm}>
            <Button>Confirm</Button>
          </div>
        </div>
       
      </div>
    </div>
  );
};

export default Modal;
