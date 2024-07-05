import React, { useState } from "react";
import styles from "../module/upresources.module.css";
import { IoChevronBackCircle } from "react-icons/io5";

const UpResources = ({setShowNewComponent1}) => {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [type, setType] = useState("link");
  const [link, setLink] = useState("");
  const [file, setFile] = useState(null);

  const handleTypeChange = (event) => {
    setType(event.target.value);
  };

    const handleBlankCardClick = () => {
      setShowNewComponent1((showNewComponent1) => !showNewComponent1);
    };

  const handleFileChange = (event) => {
    setFile(event.target.files[0]);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log({ name, description, type, link, file });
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
        <textarea
          className={styles.formControl}
          rows={10}
          placeholder="DESCRIPTION"
          name="description"
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <label className={styles.label}>
          Type:
          <label className={styles.radioLabel}>
            <input
              type="radio"
              className={styles.radioInput}
              value="link"
              checked={type === "link"}
              onChange={handleTypeChange}
            />
            Link
          </label>
          <label className={styles.radioLabel}>
            <input
              type="radio"
              className={styles.radioInput}
              value="pdf"
              checked={type === "pdf"}
              onChange={handleTypeChange}
              required
            />
            PDF
          </label>
        </label>
        {type === "link" && (
          <div className={styles.formGroup}>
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
        )}
        {type === "pdf" && (
          <div className={styles.formGroup}>
            <input
              type="file"
              className={styles.fileInput}
              accept=".pdf"
              onChange={handleFileChange}
            />
          </div>
        )}
        <button
          className={styles.sendButton}
          id="submit"
          type="submit"
          value="SAVE"
        >
          SAVE
        </button>
      </form>
    </div>
  );
};

export default UpResources;
