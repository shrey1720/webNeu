import React, { useState } from "react";
import style from "../module/pdf.module.css";
import pdflogo from "../assets/images/pdficon.jpeg";
import { FaSearch } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { IoSearch } from "react-icons/io5";

const Pdf = () => {
  const [isGridView, setIsGridView] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const toggleView = () => {
    setIsGridView(!isGridView);
  };

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const pdfItems = Array.from({ length: 9 }, (_, index) => `Pdf${index + 1}`);
  const filteredItems = pdfItems.filter((item) =>
    item.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={style.body}>
      <div className={style.header}>
        <div>PDF</div>
        <div className={style.inside}>
          <input
            type="text"
            className={style.searchBar}
            placeholder="Search..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
          <IoSearch className={style.searchIcon} />
        </div>
        <button className={style.toggleButton} onClick={toggleView}>
          {isGridView ? "List View" : "Grid View"}
        </button>
        
      </div>
      <div className={isGridView ? style.gridContainer : style.listContainer}>
        {filteredItems.map((item, index) => (
          <div
            key={index}
            className={isGridView ? style.gridElement : style.element}
          >
            <div className={isGridView ? style.gridSet : style.set}>
              <img
                src={pdflogo}
                className={isGridView ? style.gridImgs : style.imgs}
                alt="PDF Icon"
              />
              <div className={style.texts}>{item}</div>
            </div>
          </div>
        ))}
      </div>
    
    </div>
  );
};

export default Pdf;
