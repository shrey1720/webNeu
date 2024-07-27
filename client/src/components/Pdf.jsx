import React, { useEffect, useState } from "react";
import style from "../module/pdf.module.css";
import { IoSearch } from "react-icons/io5";
import DropdownMenu from "./DropdownMenu";
import Button from "./Button";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setResources } from "../features/resources/resourceSlice";
import Loader from "./Loader";
import { FaFilePdf } from "react-icons/fa6";

const Pdf = () => {
  const [isGridView, setIsGridView] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredItems, setFilteredItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const dispatch = useDispatch();
  const pdfItems = useSelector((state) => state.resource.resources) || [];

  const headers = {
    "Content-Type": "application/json",
  };

  useEffect(() => {
    const fetchLinks = async () => {
      setLoading(true);
      try {
        const res = await axios.post(
          `${process.env.REACT_APP_BASE_URL}resources/api/v1/filterResources`,
          { category: "pdf" },
          { withCredentials: true, headers }
        );
        dispatch(setResources(res.data.data));
        setLoading(false);
      } catch (error) {
        console.error("Error fetching link:", error);
        setLoading(false);
      }
    };

    fetchLinks();
  }, [dispatch]);

  const toggleView = () => {
    setIsGridView(!isGridView);
  };

  const handleSearchChange = (e) => {
    const query = e.target.value;
    setSearchQuery(query);
    searchItems(query);
  };

  const handleFilterChange = (filter) => {
    setFilter(filter);
  };

  const searchItems = (query) => {
    const newFilteredItems = pdfItems.filter((item) =>
      item.title.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredItems(newFilteredItems);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      searchItems(searchQuery);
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

  const displayedItems = searchQuery ? filteredItems : filterItems(pdfItems);

  return (
    <div className={style.body}>
      {/* <div className={style.header}>
        <div className={style.inside}>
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
            onClick={() => searchItems(searchQuery)}
          />
        <div>
          <DropdownMenu onFilterChange={handleFilterChange} />
        </div>
        <div onClick={toggleView}>
          <Button>{isGridView ? "List" : "Grid"}</Button>
        </div>
        </div>
      </div> */}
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
              onClick={() => searchItems(searchQuery)}
            />
            <DropdownMenu onFilterChange={handleFilterChange} />
            <div onClick={toggleView}>
          <Button>{isGridView ? "List" : "Grid"}</Button>
        </div>
          </div>
        </div>
      </div>
      {loading ? (
        <Loader />
      ) : displayedItems.length === 0 ? (
        <div className={style.noResults}>
          <p>No resources found</p>
        </div>
      ) : (
        <div className={isGridView ? style.gridContainer : style.listContainer}>
          {displayedItems.map((item, index) => (
            <div
              key={index}
              className={isGridView ? style.gridElement : style.element}
            >
              <a href={item.link} target="_blank" rel="noopener noreferrer">
                <div className={isGridView ? style.gridSet : style.set}>
                  <FaFilePdf
                    className={isGridView ? style.gridImgs : style.imgs}
                  />
                  <div className={style.texts}>{item.title}</div>
                </div>
              </a>
            </div>
          ))}
        </div>
      )}



<div className={isGridView ? style.gridContainer : style.listContainer}>
          
            <div

              className={isGridView ? style.gridElement : style.element}
            >
              <a target="_blank" rel="noopener noreferrer">
                <div className={isGridView ? style.gridSet : style.set}>
                  <FaFilePdf
                    className={isGridView ? style.gridImgs : style.imgs}
                  />
                  <div className={style.texts}>shuertvwuberwytuver</div>
                </div>
              </a>
            </div>
    
        </div>



    </div>
  );
};

export default Pdf;
