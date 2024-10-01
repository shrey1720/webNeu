import React, { useState } from "react";
import { Route, Routes, NavLink, Navigate } from "react-router-dom";
import styles from "../module/admin.module.css";

import Events from "./EventPanel";
import Form from "./AdminEvents";
import Resources from "./AdminLinks";
import ResForm from "./UpResources";
import Teams from "./Adminteam";
import Approveteam from "./Approveteam";
import AdminUser from "./AdminUser";
import AdminFeedback from "./AdminFeedback";
import AdminNewsLetter from "./AdminNewsLetter";
import DownloadUser from "./DownloadUser";

const Admin = () => {
  const [showNewComponent, setShowNewComponent] = useState(false);
  const [showNewComponent1, setShowNewComponent1] = useState(false);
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
                to="/admin/downloadUser"
              >
                Download Users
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

        <div className={styles.mainContent}>
          <Routes>
            <Route
              path="/events"
              element={
                showNewComponent ? (
                  <Form setShowNewComponent={setShowNewComponent} />
                ) : (
                  <Events setShowNewComponent={setShowNewComponent} />
                )
              }
            />
            <Route
              path="/resources"
              element={
                showNewComponent1 ? (
                  <ResForm setShowNewComponent1={setShowNewComponent1} />
                ) : (
                  <Resources setShowNewComponent1={setShowNewComponent1} />
                )
              }
            />
            <Route path="/teams" element={<Teams />} />
            <Route path="/approve" element={<Approveteam />} />
            <Route path="/user" element={<AdminUser />} />
            <Route path="/feedback" element={<AdminFeedback />} />
            <Route path="/newsletter" element={<AdminNewsLetter />} />
            <Route path="/downloadUser" element={<DownloadUser />} />
            <Route path="*" element={<Navigate to="/admin/events" replace />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default Admin;
