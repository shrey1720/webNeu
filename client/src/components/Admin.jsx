import React, { useState } from "react";
import { Route, Routes, NavLink, Navigate } from "react-router-dom";
import styles from "../module/admin.module.css";

import Events from "./EventPanel";
import Form from "./AdminEvents";
import Resources from "./AdminLinks";
import Teams from "./Team";

const Admin = () => {
  const [showNewComponent, setShowNewComponent] = useState(false);
  return (
    <div className={styles.outerContainer}>
      <div className={styles.adminContainer}>
        <div className={styles.sidebar}>
          <ul className={styles.sidebarList}>
            <li className={styles.sidebarItem}>
              <NavLink
                className={({ isActive }) =>
                  isActive
                    ? `${styles.sidebarLink} ${styles.active}`
                    : styles.sidebarLink
                }
                to="/admin/events"
              >
                Events
              </NavLink>
            </li>
            <li className={styles.sidebarItem}>
              <NavLink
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
            <Route path="/resources" element={<Resources />} />
            <Route path="/teams" element={<Teams />} />
            <Route path="/" element={<Navigate replace to="/admin/events" />} />
          </Routes>
        </div>
      </div>
    </div>
  );
};

export default Admin;
