import React, { useState } from "react";
import "./navbar.css";

const Navbar = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  const handleClick = (index) => {
    setActiveIndex(index);
  };

  return (
    <div className="container">
      <ul className="navlinks">
        {["Resources", "Events", "About", "Team", "Contact"].map(
          (item, index) => (
            <li
              key={index}
              className={`element ${activeIndex === index ? "active" : ""}`}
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
