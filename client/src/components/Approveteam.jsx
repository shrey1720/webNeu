import React, { useState } from "react";
import style from "../module/pdf.module.css";
import pdflogo from "../assets/images/pdficon.jpeg";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { ImCross } from "react-icons/im";
import Button from "./Button";
const ApproveTeam = () => {
  const [isGridView, setIsGridView] = useState(false);

  const toggleView = () => {
    setIsGridView(!isGridView);
  };

  const pdfItems = Array.from({ length: 9 }, (_, index) => `Pdf${index + 1}`);

  return (
    <div className={style.body}>
      <div className={style.header}>
        <div onClick={toggleView}>
          <Button>{isGridView ? "List" : "Grid"}</Button>
        </div>
      </div>
      <div className={isGridView ? style.gridContainer : style.listContainer}>
        {pdfItems.map((item, index) => (
          <div
            key={index}
            className={isGridView ? style.gridElement : style.element}
          >
            <div className={isGridView ? style.gridSet : style.set}>
              <img
                src={pdflogo}
                className={isGridView ? style.gridImgs : style.imgs}
                alt="PDF Icon"
                loading="lazy"
              />
              <div className={style.texts}>{item}</div>
              <div className={style.logo}>
                <IoMdCheckmarkCircleOutline />
                <ImCross />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ApproveTeam;
