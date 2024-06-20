import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import style from "../module/navbar.module.css";

const Navbar = () => {
  const [activeMainIndex, setActiveMainIndex] = useState(null);
  const [activeResourceIndex, setActiveResourceIndex] = useState(null);

  const handleMainClick = (index) => {
    setActiveMainIndex(index);
    setActiveResourceIndex(null);
  };

  const handleResourceClick = (index) => {
    setActiveResourceIndex(index);
    setActiveMainIndex(null);
  };

  const navItems = [
    { path: "/events", label: "Events" },
    { path: "/about", label: "About" },
    { path: "/team", label: "Team" },
    { path: "/contact", label: "Contact" },
  ];

  const resourcesItems = [
    { path: "/resources/pdf", label: "PDFs" },
    { path: "/resources/link", label: "Links" },
  ];

  return (
    <div className={style.container}>
      <div className={style.tab}>
        <input
          type="checkbox"
          name="acc"
          id="chck"
          className={style.accordianInput}
        />
        <label className={style.tabLabel} htmlFor="chck">
          Resources
        </label>
        <div className={style.tabContent}>
          <ul className={style.navlinks}>
            {resourcesItems.map((item, index) => (
              <NavLink to={item.path}>
                <li
                  key={index}
                  className={`${style.element} ${
                    activeResourceIndex === index ? style.active : ""
                  }`}
                  onClick={() => handleResourceClick(index)}
                >
                  {item.label}
                </li>
              </NavLink>
            ))}
          </ul>
        </div>
      </div>
      <ul className={style.navlinks}>
        {navItems.map((item, index) => (
          <NavLink to={item.path}>
            <li
              key={index}
              className={`${style.element} ${
                activeMainIndex === index ? style.active : ""
              }`}
              onClick={() => handleMainClick(index)}
            >
              {item.label}
            </li>
          </NavLink>
        ))}
      </ul>
    </div>
  );
};

export default Navbar;
