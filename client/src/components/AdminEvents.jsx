import React, { useRef, useState } from "react";
import styles from "../module/adminevents.module.css";
import { IoChevronBackCircle } from "react-icons/io5";
import Button from "./Button";
import axios from "axios";
import Loader from "./Loader";
import { ToastContainer, toast } from "react-toastify";
const envAccess = import.meta.env;


const AdminEvents = ({ setShowNewComponent }) => {
  const [loading, setLoading] = useState(false);
  const nameRef = useRef("");
  const descriptionRef = useRef("");
  const eventtypeRef = useRef("current");
  const linkRef = useRef("");
  const imageRef = useRef("");
  const eventDateRef = useRef("");

  const handleBlankCardClick = () => {
    setShowNewComponent((showNewComponent) => !showNewComponent);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    setLoading(true);

    const name = nameRef.current.value;
    const description = descriptionRef.current.value;
    const eventType = eventtypeRef.current.value;
    const eventDate = eventDateRef.current.value;
    const image = imageRef.current.files[0];
    const registrationLink = linkRef.current.value;

    const formData = new FormData();
    formData.append("title", name);
    formData.append("description", description);
    formData.append("type", eventType);
    formData.append("date", eventDate);
    formData.append("thumbnail", image);
    formData.append("registrationLink", registrationLink);

    axios
      .post(
        `${envAccess.VITE_REACT_APP_BASE_URL}events/api/v1/createEvent`,
        formData,
        {
          withCredentials: true,
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      )
      .then((res) => {
        setLoading(false);
        if (res?.data?.success) {
           toast.success(res?.data?.message, {
             autoClose: 1500,
             closeButton: false,
             onClose: () => {
               setShowNewComponent((showNewComponent) => !showNewComponent);
             },
           });
          
        }
        else{
          toast.error(res?.data?.message, {
            autoClose: 1500,
            closeButton: false
          });
        }

       
      })
      .catch((error) => {
        setLoading(false);
        toast.error(error?.response?.data?.message, {
          autoClose: 1500,
          closeButton: false,
        });
      });
  };

  if (loading) {
    return <Loader />;
  }

  return (
    <>
      <ToastContainer />

      <div className={styles.wrapper}>
        <button className={styles.backButton} onClick={handleBlankCardClick}>
          <IoChevronBackCircle />
        </button>
        <form
          id="contact-form"
          className={styles.contactForm}
          onSubmit={handleSubmit}
        >
          <div className={styles.formGroup}>
            <label className={styles.label}>Event Name</label>
            <input
              type="text"
              className={styles.formControl}
              id="name"
              placeholder="NAME"
              name="name"
              ref={nameRef}
              required
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Event Type</label>
            <select className={styles.formControl} ref={eventtypeRef} required>
              <option value="previous">Previous</option>
              <option value="current">Current</option>
              <option value="upcoming">Upcoming</option>
            </select>
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Image </label>
            <input
              type="file"
              className={styles.formControl}
              id="image"
              name="image"
              ref={imageRef}
              accept="image/jpeg, image/png, image/jpg"
            />
          </div>
          <label className={styles.label}>Event Description</label>
          <textarea
            className={styles.formControl}
            rows={10}
            placeholder="DESCRIPTION"
            name="description"
            required
            ref={descriptionRef}
          />
          <div className={styles.formGroup}>
            <label className={styles.label}>Registration Link</label>
            <input
              type="text"
              className={styles.formControl}
              id="link"
              placeholder="LINK"
              name="link"
              ref={linkRef}
            />
          </div>
          <div className={styles.formGroup}>
            <label className={styles.label}>Event Date</label>
            <input
              type="date"
              className={styles.formControl}
              id="eventDate"
              name="eventDate"
              ref={eventDateRef}
              required
            />
          </div>
          <div
            className={styles.sendButton}
            id="submit"
            type="submit"
            value="SAVE"
          >
            <Button>SAVE</Button>
          </div>
        </form>
      </div>
    </>
  );
};

export default AdminEvents;
