import React, { useState } from "react";
import style from "../module/links.module.css";

import { IoSearch } from "react-icons/io5";
const Links = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchChange = (e) => {
    setSearchQuery(e.target.value);
  };

  const links = [
    {
      title: "Title 1",
      description:
        "Description 1 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo co",
      url: "https://material/neuralize/xyz/abc1",
    },
    {
      title: "Title 2",
      description:
        "Description 2 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo co",
      url: "https://material/neuralize/xyz/abc2",
    },
    {
      title: "Title 3",
      description:
        "Description 3 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo co",
      url: "https://material/neuralize/xyz/abc3",
    },
    {
      title: "Title 4",
      description:
        "Description 4 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo co",
      url: "https://material/neuralize/xyz/abc4",
    },
    {
      title: "Title 5",
      description:
        "Description 5 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo co",
      url: "https://material/neuralize/xyz/abc5",
    },
    {
      title: "Title 6",
      description:
        "Description 6 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo co",
      url: "https://material/neuralize/xyz/abc6",
    },
    {
      title: "Title 7",
      description:
        "Description 7 Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo co",
      url: "https://material/neuralize/xyz/abc7",
    },
  ];

  const filteredLinks = links.filter(
    (link) =>
      link.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      link.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className={style.body}>
      <div className={style.header}>
        <div className={style.inside}>
          <div className={style.title}>LINKS!</div>{" "}
          <input
            type="text"
            className={style.searchBar}
            placeholder="    Search..."
            value={searchQuery}
            onChange={handleSearchChange}
          />
          <IoSearch className={style.searchIcon} />
        </div>
      </div>
      {filteredLinks.map((link, index) => (
        <div key={index} className={style.element}>
          <h3>{link.title}</h3>
          <p>{link.description}</p>
          <button
            className={style.btns}
            onClick={() => (window.location.href = link.url)}
          >
            Explore now
          </button>
        </div>
      ))}
    </div>
  );
};

export default Links;
