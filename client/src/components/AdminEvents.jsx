import React, { useState } from "react";
import styles from "../module/adminevents.module.css";
import { IoChevronBackCircle } from "react-icons/io5";
import Button from "./Button";
const AdminEvents = ({ setShowNewComponent }) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [eventType, setEventType] = useState("current");
  const [link, setLink] = useState("");
  const [image, setImage] = useState(null);
  const [eventDate, setEventDate] = useState("");

  const handleEventTypeChange = (event) => {
    setEventType(event.target.value);
  };
  const handleBlankCardClick = () => {
    setShowNewComponent((showNewComponent) => !showNewComponent);
  };

  const handleImageChange = (event) => {
    setImage(event.target.files[0]);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log({ name, description, eventType, link, image, eventDate });
  };

  return (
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
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Event Type</label>
          <select
            className={styles.formControl}
            value={eventType}
            onChange={handleEventTypeChange}
            required
          >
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
            onChange={handleImageChange}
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
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <div className={styles.formGroup}>
          <label className={styles.label}>Registration Link</label>
          <input
            type="text"
            className={styles.formControl}
            id="link"
            placeholder="LINK"
            name="link"
            value={link}
            onChange={(e) => setLink(e.target.value)}
            required
          />
        </div>
        <div className={styles.formGroup}>
          <label className={styles.label}>Event Date</label>
          <input
            type="date"
            className={styles.formControl}
            id="eventDate"
            name="eventDate"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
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
  );
};

export default AdminEvents;
