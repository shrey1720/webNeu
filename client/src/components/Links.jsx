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
import { Helmet } from "react-helmet-async";
import ReactPaginate from "react-paginate";
import { FaCircleChevronLeft, FaCircleChevronRight } from "react-icons/fa6";

const Links = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredLinks, setFilteredLinks] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("all");

  const [currentPage, setCurrentPage] = useState(0);
  const itemsPerPage = 10;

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
    setCurrentPage(0);
  };

  const searchLinks = (query) => {
    const newFilteredLinks = links.filter(
      (link) =>
        link.title.toLowerCase().includes(query.toLowerCase()) ||
        link.description.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredLinks(newFilteredLinks);
    setIsSearching(true);
    setCurrentPage(0);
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

  // Calculate the items to display on the current page
  const pageCount = Math.ceil(displayedLinks.length / itemsPerPage);
  const offset = currentPage * itemsPerPage;
  const currentItems = displayedLinks.slice(offset, offset + itemsPerPage);

  const handlePageClick = ({ selected }) => {
    setCurrentPage(selected);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    url: "https://neuralize.in/resources/link",
    name: "links",
    description:
      "Explore valuable resources and external links related to Python and AI/ML to enhance your learning journey with Neuralize.",
    potentialAction: [
      {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate:
            "https://neuralize.in/resources/link/search?q={search_term_string}",
        },
        "query-input": "required name=search_term_string",
      },
    ],
  };

  return (
    <div className={style.body}>
      <Helmet>
        <title>Links</title>
        <meta
          name="description"
          content="Explore valuable resources and external links related to Python and AI/ML to enhance your learning journey with Neuralize."
        ></meta>
        <meta
          name="keywords"
          content="neuralize links, links neuralize, neuralize resources, AI learning resources, links to learn ai, links to learn ai neuralize, ai learning resources msu"
        ></meta>
        <meta name="author" content="Neuralize"></meta>
        <meta property="og:title" content="Links"></meta>
        <meta
          property="og:description"
          content="Explore valuable resources and external links related to Python and AI/ML to enhance your learning journey with Neuralize."
        ></meta>
        <meta property="og:type" content="website"></meta>
        <meta
          property="og:url"
          content="https://neuralize.in/resources/link"
        ></meta>
        <meta
          property="og:image"
          content="https://neuralize.in/static/media/neuralize-favicon-color-with-background.a9f32d78375e866696a8.png"
        ></meta>
        <meta property="og:site_name" content="Neuralize"></meta>
        <link rel="canonical" href="/resources/link"></link>
      </Helmet>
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
      ) : currentItems.length === 0 ? (
        <div className={style.noResults}>
          <p>No resources found</p>
        </div>
      ) : (
        <div>
          <div className={style.parent}>
            {currentItems.map((link, index) => (
              <div key={index} className={style.element}>
                <div className={style.titleCntr}>
                  <div className={style.icon}>
                    <FaLink size={20} />
                  </div>
                  <div className={style.title}>{link.title}</div>
                </div>
                <div className={style.description}>{link.description}</div>
                <div className={style.btnCntr}>
                  <Link
                    to={link.link}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Button>Explore now</Button>
                  </Link>
                </div>
              </div>
            ))}
            {pageCount > 1 && (
              <ReactPaginate
                previousLabel={<FaCircleChevronLeft />}
                nextLabel={<FaCircleChevronRight />}
                breakLabel={"..."}
                breakClassName={style.break}
                pageCount={pageCount}
                marginPagesDisplayed={2}
                pageRangeDisplayed={3}
                onPageChange={handlePageClick}
                containerClassName={style.pagination}
                pageClassName={style.page}
                activeClassName={style.active}
                previousClassName={style.prev}
                nextClassName={style.next}
              />
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Links;
