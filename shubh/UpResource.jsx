import React, { useEffect, useRef, useState } from "react";
import style from "./upresources.module.css";
import { LuUpload } from "react-icons/lu";
import { LuDownload } from "react-icons/lu";
import { IoMdCheckboxOutline, IoIosCheckmarkCircle } from "react-icons/io";
const UpResource = () => {
  const [fileName, setFileName] = useState("");
  const [fileSize, setFileSize] = useState("");
  const [fileFlag, setFileFlag] = useState(0);
  const [isFileUploaded, setIsFileUploaded] = useState(false);
  const [cannotUploadMessage, setCannotUploadMessage] = useState(false);
  const [uploadIcon, setUploadIcon] = useState(<LuUpload />);
  const [dragDropText, setDragDropText] = useState("Drag & drop any file here");

  const fileInputRef = useRef(null);
  const progressBarRef = useRef(null);
  const uploadedFileRef = useRef(null);
  const uploadButtonRef = useRef(null);
  const uploadIconRef = useRef(null);
  const dragDropTextRef = useRef(null);
  const draggableFileAreaRef = useRef(null);

  useEffect(() => {
    const isAdvancedUpload = (() => {
      const div = document.createElement("div");
      return (
        ("draggable" in div || ("ondragstart" in div && "ondrop" in div)) &&
        "FormData" in window &&
        "FileReader" in window
      );
    })();

    if (isAdvancedUpload) {
      const draggableFileArea = draggableFileAreaRef.current;

      const handleDragEvents = (e) => {
        e.preventDefault();
        e.stopPropagation();
      };

      const handleDragOver = () => {
        setUploadIcon(<LuDownload />);
        setDragDropText("Drop your file here!");
      };

      const handleDrop = (e) => {
        setUploadIcon(<IoMdCheckboxOutline />);
        setDragDropText("File Dropped Successfully!");
        const files = e.dataTransfer.files;
        if (fileInputRef.current) {
          fileInputRef.current.files = files;
        }
        setFileName(files[0].name);
        setFileSize((files[0].size / 1024).toFixed(1) + " KB");
        if (uploadedFileRef.current) {
          uploadedFileRef.current.style.display = "flex";
        }
        if (progressBarRef.current) {
          progressBarRef.current.style.width = "0";
        }
        setFileFlag(0);
        setIsFileUploaded(true);
      };

      [
        "drag",
        "dragstart",
        "dragend",
        "dragover",
        "dragenter",
        "dragleave",
        "drop",
      ].forEach((evt) => {
        draggableFileArea.addEventListener(evt, handleDragEvents);
      });

      ["dragover", "dragenter"].forEach((evt) => {
        draggableFileArea.addEventListener(evt, handleDragOver);
      });

      draggableFileArea.addEventListener("drop", handleDrop);

      return () => {
        [
          "drag",
          "dragstart",
          "dragend",
          "dragover",
          "dragenter",
          "dragleave",
          "drop",
        ].forEach((evt) => {
          draggableFileArea.removeEventListener(evt, handleDragEvents);
        });

        ["dragover", "dragenter"].forEach((evt) => {
          draggableFileArea.removeEventListener(evt, handleDragOver);
        });

        draggableFileArea.removeEventListener("drop", handleDrop);
      };
    }
  }, []);

  const handleFileInputChange = (e) => {
    const files = e.target.files;
    setFileName(files[0].name);
    setFileSize((files[0].size / 1024).toFixed(1) + " KB");
    if (uploadedFileRef.current) {
      uploadedFileRef.current.style.display = "flex";
    }
    if (progressBarRef.current) {
      progressBarRef.current.style.width = "0";
    }
    setFileFlag(0);
    setIsFileUploaded(true);
  };

  const handleUploadClick = () => {
    if (isFileUploaded) {
      if (fileFlag === 0) {
        setFileFlag(1);
        let width = 0;
        const id = setInterval(() => {
          if (width >= 390) {
            clearInterval(id);
            if (uploadButtonRef.current) {
              uploadButtonRef.current.innerHTML = `<span className={style.uploadButtonIcon}><IoIosCheckmarkCircle /></span> Uploaded`;
            }
          } else {
            width += 5;
            if (progressBarRef.current) {
              progressBarRef.current.style.width = width + "px";
            }
          }
        }, 50);
      }
    } else {
      setCannotUploadMessage(true);
    }
  };

  const handleCancelAlertClick = () => {
    setCannotUploadMessage(false);
  };

  const handleRemoveFileClick = () => {
    if (uploadedFileRef.current) {
      uploadedFileRef.current.style.display = "none";
    }
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
    setUploadIcon(<LuUpload />);
    setDragDropText("Drag & drop any file here");
    setFileName("");
    setFileSize("");
    setIsFileUploaded(false);
  };

  return (
    <form className={style.formContainer} encType="multipart/form-data">
      <div className={style.uploadFilesContainer}>
        <div className={style.dragFileArea} ref={draggableFileAreaRef}>
          <span
            className={`${style.materialIconsOutlined} ${style.uploadIcon}`}
            ref={uploadIconRef}
          >
            {uploadIcon}
          </span>
          <h3 className={style.dynamicMessage} ref={dragDropTextRef}>
            {dragDropText}
          </h3>
          <label className={style.label}>
            or
            <span className={style.browseFiles}>
              <input
                type="file"
                className={style.defFileInput}
                ref={fileInputRef}
                onChange={handleFileInputChange}
              />
              <span className={style.browseFilesText}>browse file</span>
              <span>from device</span>
            </span>
          </label>
        </div>
        {cannotUploadMessage && (
          <span className={style.cannotUploadMessage}>
            <span className={``}>error</span>
            Please select a file first
            <span className={``} onClick={handleCancelAlertClick}>
              cancel
            </span>
          </span>
        )}
        <div className={style.fileBlock} ref={uploadedFileRef}>
          <div className={style.fileInfo}>
            <span
              className={`${style.materialIconsOutlined} ${style.fileIcon}`}
            >
              description
            </span>
            <span className={style.fileName}>{fileName}</span> |
            <span className={style.fileSize}>{fileSize}</span>
          </div>
          <span
            className={`${style.materialIcons} ${style.removeFileIcon}`}
            onClick={handleRemoveFileClick}
          >
            delete
          </span>
          <div className={style.progressBar} ref={progressBarRef}></div>
        </div>
        <button
          type="button"
          className={style.uploadButton}
          ref={uploadButtonRef}
          onClick={handleUploadClick}
          disabled={!isFileUploaded}
        >
          Upload
        </button>
      </div>
    </form>
  );
};

export default UpResource;
