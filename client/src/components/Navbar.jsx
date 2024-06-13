import React, { useState } from "react";
import style from "../module/navbar.module.css";

const Navbar = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleClick = (index) => {
    setActiveIndex(index);
  };

  return (
    <div className={style.container}>
      <ul className={style.navlinks}>
        {["Resources", "Events", "About", "Team", "Contact"].map(
          (item, index) => (
            <li
              key={index}
              className={`${style.element} ${activeIndex === index ? `${style.active}` : ""}`}
              onClick={() => handleClick(index)}
            >
              {item}
            </li>
          )
        )}
      </ul>
    </div>
  );
};

export default Navbar;
