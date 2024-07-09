import React, { useState } from "react";
import styles from "../module/dropdown.module.css";
import { FaFilter } from "react-icons/fa";
const DropdownMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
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
          <a href="#option1" className={styles.menuItem} role="menuitem">
            Option 1
          </a>
          <a href="#option2" className={styles.menuItem} role="menuitem">
            Option 2
          </a>
          <a href="#option3" className={styles.menuItem} role="menuitem">
            Option 3
          </a>
          <a href="#option4" className={styles.menuItem} role="menuitem">
            Option 4
          </a>
        </div>
      )}
    </div>
  );
};

export default DropdownMenu;
