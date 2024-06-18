import React, { useState } from "react";
import style from "../module/navbar.module.css";
import { Link } from "react-router-dom";

const Navbar = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleClick = (index) => {
    setActiveIndex(index);
  };

  const navItems = [
    {
      name: "Resources",
      path: "/resources",
    
    },
    {
      name: "Events",
      path: "/events",
     
    },
    {
      name: "About",
      path: "/about",
     
    },
    {
      name: "Team",
      path: "/team",
    
    },
    {
      name: "Contact",
      path: "/contact",
    
    },
  ];

  return (
    <div className={style.container}>
      <ul className={style.navlinks}>

        {navItems.map(
          (item, index) => (
            <Link to={item.path}>
            <li
              key={index}
              className={`${style.element} ${activeIndex === index ? `${style.active}` : ""}`}
              onClick={() => handleClick(index)}
            >
              {item.name}
            </li>
            </Link>
          )
        )}
      </ul>
    </div>
  );
};

export default Navbar;
