import React, { useEffect, useState } from "react";
import style from "../module/links.module.css";
import DropdownMenu from "./DropdownMenu";
import { IoSearch } from "react-icons/io5";
import Button from "./Button";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setResources } from "../features/resources/resourceSlice";
import { Link } from "react-router-dom";
import Loader from "./Loader";
import { FaLink } from "react-icons/fa";

const Links = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredLinks, setFilteredLinks] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const dispatch = useDispatch();
  const links = useSelector((state) => state.resource.resources) || [];

  const headers = {
    "Content-Type": "application/json",
  };

  useEffect(() => {
    const fetchLinks = async () => {
      setLoading(true);
      try {
        const res = await axios.post(
          `${process.env.REACT_APP_BASE_URL}resources/api/v1/filterResources`,
          { category: "link" },
          { withCredentials: true, headers }
        );
        dispatch(setResources(res.data.data));
        setLoading(false);
      } catch (error) {
        console.error("Error fetching links:", error);
        setLoading(false);
      }
    };

    fetchLinks();
  }, [dispatch]);

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    searchLinks(query);
  };

  const handleFilterChange = (filter) => {
    setFilter(filter);
  };

  const searchLinks = (query) => {
    const newFilteredLinks = links.filter(
      (link) =>
        link.title.toLowerCase().includes(query.toLowerCase()) ||
        link.description.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredLinks(newFilteredLinks);
    setIsSearching(true);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      searchLinks(searchQuery);
    }
  };

  const filterItems = (items) => {
    const currentDate = new Date();
    if (filter === "currentMonth") {
      const currentMonth = currentDate.getMonth();
      const currentYear = currentDate.getFullYear();
      return items.filter((item) => {
        const itemDate = new Date(item.createdAt);
        return (
          itemDate.getMonth() === currentMonth &&
          itemDate.getFullYear() === currentYear
        );
      });
    } else if (filter === "last6Months") {
      const sixMonthsAgo = new Date();
      sixMonthsAgo.setMonth(currentDate.getMonth() - 6);
      return items.filter((item) => {
        const itemDate = new Date(item.createdAt);
        return itemDate >= sixMonthsAgo && itemDate <= currentDate;
      });
    } else if (filter === "lastYear") {
      const lastYear = currentDate.getFullYear() - 1;
      return items.filter((item) => {
        const itemDate = new Date(item.createdAt);
        return itemDate.getFullYear() === lastYear;
      });
    }
    return items;
  };

  const displayedLinks = isSearching ? filteredLinks : filterItems(links);

  return (
    <div className={style.body}>
      <div className={style.header}>
        <div className={style.inside}>
          <div className={style.search}>
            <input
              type="text"
              className={style.searchBar}
              placeholder="Search..."
              value={searchQuery}
              onChange={handleSearchChange}
              onKeyPress={handleKeyPress}
            />
            <IoSearch
              className={style.searchIcon}
              onClick={() => searchLinks(searchQuery)}
            />
            <DropdownMenu onFilterChange={handleFilterChange} />
          </div>
        </div>
      </div>
      {loading ? (
        <Loader />
      ) : displayedLinks.length === 0 ? (
        <div className={style.noResults}>
          <p>No resources found</p>
        </div>
      ) : (
        <div className={style.parent}>
          {displayedLinks.map((link, index) => (
            <div key={index} className={style.element}>
              <FaLink />
              <h3>{link.title}</h3>
              <p>{link.description}</p>
              <div>
                <Link
                  to={link.link}
                  style={{ display: "flex", width: "150px" }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button>Explore now</Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}



<div className={style.parent}>

            <div  className={style.element}>
              <FaLink />
              <h3>titlebcygrbb</h3>
              <p>descriptioncnrwhgtwbregtyretrterybteruybt</p>
              <div>
                <Link

                  style={{ display: "flex", width: "150px" }}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button>Explore now</Button>
                </Link>
              </div>
            </div>

        </div>




    </div>
  );
};

export default Links;
