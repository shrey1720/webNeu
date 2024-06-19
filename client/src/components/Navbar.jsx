import React, { useState } from "react";
import style from "../module/navbar.module.css";

const Navbar = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [resourcesExpanded, setResourcesExpanded] = useState(false);

  const handleClick = (index) => {
    setActiveIndex(index);
    if (index === 0) {
      toggleResources();
    }
  };

  const toggleResources = () => {
    setResourcesExpanded(!resourcesExpanded);
  };

  const navItems = [
    { label: "Resources" },
    { path: "/events", label: "Events" },
    { path: "/about", label: "About" },
    { path: "/team", label: "Team" },
    { path: "/contact", label: "Contact" },
  ];
  const updatedNavItems = [
    { path: "/resources/pdf", label: "PDFs" },
    { path: "/resources/link", label: "Links" },
    { path: "/events", label: "Events" },
    { path: "/about", label: "About" },
    { path: "/team", label: "Team" },
    { path: "/contact", label: "Contact" },
  ];

  const currentNavItems = resourcesExpanded ? updatedNavItems : navItems;

  return (
    <div className={style.container}>
      <ul className={style.navlinks}>
        {currentNavItems.map((item, index) => (
          <li
            key={index}
            className={`${style.element} ${
              activeIndex === index ? style.active : ""
            }`}
            onClick={() => handleClick(index)}
          >
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Navbar;
