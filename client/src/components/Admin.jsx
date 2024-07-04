import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  NavLink,
} from "react-router-dom";
import styles from "../module/admin.module.css";

import Events from "./EventPanel";
import Form from "./AdminEvents";
import Resources from "./AdminLinks";
import Teams from "./Team";

const Admin = () => {
  const [showNewComponent, setShowNewComponent] = useState(false);
  return (
    <Router>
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
                  to="/admin"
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
                  to="/admin-resources"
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
                  to="/admin-teams"
                >
                  Teams
                </NavLink>
              </li>
            </ul>
          </div>

          <div className={styles.mainContent}>
            <Routes>
              <Route
                path="/admin"
                element={
                  showNewComponent ? (
                    <Form setShowNewComponent={setShowNewComponent} />
                  ) : (
                    <Events setShowNewComponent={setShowNewComponent} />
                  )
                }
              />
              <Route path="/admin-resources" element={<Resources />} />
              <Route path="/admin-teams" element={<Teams />} />
            </Routes>
          </div>
        </div>
      </div>
    </Router>
  );
};

export default Admin;
