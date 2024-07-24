import React, { useState } from "react";
import styles from "../module/dropdown.module.css";
import { FaFilter } from "react-icons/fa";

const DropdownMenu = ({ onFilterChange }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  const handleFilterChange = (filter) => {
    onFilterChange(filter);
    setIsOpen(false);
  };

  return (
    <div className={styles.dropdownContainer}>
      <FaFilter className={styles.filterIcon} onClick={toggleDropdown} />
      {isOpen && (
        <div
          className={styles.dropdownMenu}
          role="menu"
          aria-orientation="vertical"
          aria-labelledby="menu-button"
        >
          <a
            href="#all"
            className={styles.menuItem}
            role="menuitem"
            onClick={() => handleFilterChange("all")}
          >
            All Resources
          </a>
          <a
            href="#currentMonth"
            className={styles.menuItem}
            role="menuitem"
            onClick={() => handleFilterChange("currentMonth")}
          >
            Current Month
          </a>
          <a
            href="#last6Months"
            className={styles.menuItem}
            role="menuitem"
            onClick={() => handleFilterChange("last6Months")}
          >
            Last 6 Months
          </a>
          <a
            href="#lastYear"
            className={styles.menuItem}
            role="menuitem"
            onClick={() => handleFilterChange("lastYear")}
          >
            Last Year
          </a>
        </div>
      )}
    </div>
  );
};

export default DropdownMenu;
