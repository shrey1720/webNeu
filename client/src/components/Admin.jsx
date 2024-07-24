import React, { useState } from "react";
import { Route, Routes, NavLink, Navigate,Outlet } from "react-router-dom";
import styles from "../module/admin.module.css";



const Admin = () => {
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);

  const toggleDropdown = () => {
    setIsDropdownOpen(!isDropdownOpen);
  };

  const handleMenuItemClick = () => {
    setIsDropdownOpen(false);
  };

  return (
    <div className={styles.outerContainer}>
      <div className={styles.adminContainer}>
        <div className={styles.sidebar}>
          <button className={styles.dropdownButton} onClick={toggleDropdown}>
            Menu
          </button>
          <ul
            className={`${styles.sidebarList} ${
              isDropdownOpen ? styles.show : ""
            }`}
          >
            <li className={styles.sidebarItem}>
              <NavLink
                className={({ isActive }) =>
                  isActive
                    ? `${styles.sidebarLink} ${styles.active}`
                    : styles.sidebarLink
                }
                onClick={handleMenuItemClick}
                to="/admin/events"
              >
                Events
              </NavLink>
            </li>
            <li className={styles.sidebarItem}>
              <NavLink
                onClick={handleMenuItemClick}
                className={({ isActive }) =>
                  isActive
                    ? `${styles.sidebarLink} ${styles.active}`
                    : styles.sidebarLink
                }
                to="/admin/resources"
              >
                Resources
              </NavLink>
            </li>
            <li className={styles.sidebarItem}>
              <NavLink
                onClick={handleMenuItemClick}
                className={({ isActive }) =>
                  isActive
                    ? `${styles.sidebarLink} ${styles.active}`
                    : styles.sidebarLink
                }
                to="/admin/teams"
              >
                Teams
              </NavLink>
            </li>
            <li className={styles.sidebarItem}>
              <NavLink
                onClick={handleMenuItemClick}
                className={({ isActive }) =>
                  isActive
                    ? `${styles.sidebarLink} ${styles.active}`
                    : styles.sidebarLink
                }
                to="/admin/user"
              >
                Users
              </NavLink>
            </li>
            <li className={styles.sidebarItem}>
              <NavLink
                onClick={handleMenuItemClick}
                className={({ isActive }) =>
                  isActive
                    ? `${styles.sidebarLink} ${styles.active}`
                    : styles.sidebarLink
                }
                to="/admin/feedback"
              >
                Feedback
              </NavLink>
            </li>
            <li className={styles.sidebarItem}>
              <NavLink
                onClick={handleMenuItemClick}
                className={({ isActive }) =>
                  isActive
                    ? `${styles.sidebarLink} ${styles.active}`
                    : styles.sidebarLink
                }
                to="/admin/newsletter"
              >
                Newsletter
              </NavLink>
            </li>
            {/* <li className={styles.sidebarItem}>
              <NavLink
                onClick={handleMenuItemClick}
                className={({ isActive }) =>
                  isActive
                    ? `${styles.sidebarLink} ${styles.active}`
                    : styles.sidebarLink
                }
                to="/admin/approve"
              >
                ApproveTeam
              </NavLink>
            </li> */}
          </ul>
        </div>

        {/* <div className={styles.mainContent}> */}
          <Outlet/>
        {/* </div> */}
      </div>
    </div>
  );
};

export default Admin;
