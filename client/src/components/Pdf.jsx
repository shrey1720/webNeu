import React, { useEffect, useState } from "react";
import style from "../module/pdf.module.css";
import { IoSearch } from "react-icons/io5";
import DropdownMenu from "./DropdownMenu";
import Button from "./Button";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setResources } from "../features/resources/resourceSlice";
import Loader from "./Loader";
import { FaCircleChevronLeft, FaCircleChevronRight, FaFilePdf } from "react-icons/fa6";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import ReactPaginate from "react-paginate";

const Pdf = () => {
   const [isGridView, setIsGridView] = useState(false);
   const [searchQuery, setSearchQuery] = useState("");
   const [filteredItems, setFilteredItems] = useState([]);
   const [loading, setLoading] = useState(true);
   const [filter, setFilter] = useState("all");
   const [currentPage, setCurrentPage] = useState(0);
   let itemsPerPage ;

  const dispatch = useDispatch();
  // const pdfItems = useSelector((state) => state.resource.resources) || [];
  const pdfItems = [{
    title: "Python Basics",
    link: "https://neuralize.in/resources/pdf/python-basics.pdf",
    category: "pdf"}
  ,{title: "Python Basics",
    link: "https://neuralize.in/resources/pdf/python-basics.pdf",
    category: "pdf"},{title: "Python Basics",
    link: "https://neuralize.in/resources/pdf/python-basics.pdf",
    category: "pdf"},{title: "Python Basics",
    link: "https://neuralize.in/resources/pdf/python-basics.pdf",
    category: "pdf"},{title: "Python Basics",
    link: "https://neuralize.in/resources/pdf/python-basics.pdf",
    category: "pdf"},{title: "Python Basics",
    link: "https://neuralize.in/resources/pdf/python-basics.pdf",
    category: "pdf"},{title: "Python Basics",
    link: "https://neuralize.in/resources/pdf/python-basics.pdf",
    category: "pdf"},{title: "Python Basics",
    link: "https://neuralize.in/resources/pdf/python-basics.pdf",
    category: "pdf"},{title: "Python Basics",
    link: "https://neuralize.in/resources/pdf/python-basics.pdf",
    category: "pdf"},{title: "Python Basics",
    link: "https://neuralize.in/resources/pdf/python-basics.pdf",
    category: "pdf"}
  ];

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
    setCurrentPage(0); // Reset to the first page when view changes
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
    setCurrentPage(0); // Reset to the first page when search changes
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

  // Adjust itemsPerPage based on view mode
   itemsPerPage = isGridView ? 20 : 10;

  const pageCount = Math.ceil(displayedItems.length / itemsPerPage);

  const handlePageClick = ({ selected }) => {
    setCurrentPage(selected);
  };

  const paginatedItems = displayedItems.slice(
    currentPage * itemsPerPage,
    (currentPage + 1) * itemsPerPage
  );


  return (
    <div className={style.body}>
      <Helmet>
        <title>PDF</title>
        <meta
          name="description"
          content="Access downloadable PDFs with tutorials, guides, and research materials to support your Python and AI/ML studies with Neuralize."
        ></meta>
        <meta
          name="keywords"
          content="neuralize pdfs, pdfs neuralize, neuralize resources, AI learning resources, pdfs to learn ai, pdfs to learn ai neuralize, ai learning resources msu"
        ></meta>
        <meta name="author" content="Neuralize"></meta>
        <meta property="og:title" content="PDF"></meta>
        <meta
          property="og:description"
          content="Neuralize club is dedicated to empowering students with Python and AI/ML skills. We offer learning resources and innovative tools to master cutting-edge technologies."
        ></meta>
        <meta property="og:type" content="website"></meta>
        <meta
          property="og:url"
          content="https://neuralize.in/resources/pdf"
        ></meta>
        <meta
          property="og:image"
          content="https://neuralize.in/static/media/neuralize-favicon-color-with-background.a9f32d78375e866696a8.png"
        ></meta>
        <meta property="og:site_name" content="Neuralize"></meta>
        <link rel="canonical" href="/resources/pdf"></link>
        <meta name="robots" content="index, follow"></meta>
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
              onClick={() => searchItems(searchQuery)}
            />
            <DropdownMenu onFilterChange={handleFilterChange} />
            <div onClick={toggleView} style={{ padding: "0 10px" }}>
              <Button>{isGridView ? "List" : "Grid"}</Button>
            </div>
          </div>
        </div>
      </div>
      {loading ? (
        <Loader />
      ) : paginatedItems.length === 0 ? (
        <div className={style.noResults}>
          <p>No resources found</p>
        </div>
      ) : (
        <div className={isGridView ? style.gridContainer : style.listContainer}>
          {paginatedItems.map((item, index) => (
            <Link
              to={item.link}
              key={index}
              className={isGridView ? style.gridElement : style.element}
            >
              <div className={isGridView ? style.gridSet : style.set}>
                <FaFilePdf
                  className={isGridView ? style.gridImgs : style.imgs}
                />
              </div>
              <div className={isGridView ? style.gridTexts : style.texts}>
                {item.title}
              </div>
            </Link>
          ))}
        </div>
      )}
      {paginatedItems.length > 10 && (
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
      />)}
    </div>
  );
};

export default Pdf;
