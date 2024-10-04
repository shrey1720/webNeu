import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setAllUsers } from "../features/users/usersSlice";
import { ToastContainer } from "react-toastify";
import style from "../module/adminlinks.module.css";
import Loader from "./Loader";
import { IoSearch } from "react-icons/io5";
import styles from "../module/pdf.module.css";
const envAccess = import.meta.env;

const AdminUser = () => {
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const dispatch = useDispatch();
  const users = useSelector((state) => state.users.allUsers) || [];

  useEffect(() => {
    const fetchProfiles = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `${envAccess.VITE_REACT_APP_BASE_URL}users/api/v1/getProfiles`,
          {
            withCredentials: true,
          }
        );
        const sortedUsers = response?.data?.data?.sort((a, b) => {
          const dateA = new Date(a.updatedAt);
          const dateB = new Date(b.updatedAt);

          if (isNaN(dateA) && isNaN(dateB)) return 0;
          if (isNaN(dateA)) return 1;
          if (isNaN(dateB)) return -1;
          return dateB - dateA;
        });
        dispatch(setAllUsers(sortedUsers));
      } catch (error) {
        console.error("Error fetching profiles:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfiles();
  }, [dispatch]);

  const handleSearch = (e) => {
    setSearchQuery(e.target.value);
    console.log(e.target.value);
  };

  const filteredUsers = users.filter(
    (user) =>{
      return user?.name?.toLowerCase()?.includes(searchQuery.toLowerCase()) ||
      user?.email?.toLowerCase()?.includes(searchQuery.toLowerCase()) || 
        user?.authType?.toLowerCase()?.includes(searchQuery.toLowerCase());
    }
  );

  return (
    <>
      <ToastContainer />
      <div className={style.body}>
        <div className={styles.inside}>
          <input
            type="text"
            className={styles.searchBar}
            placeholder="Search..."
            value={searchQuery}
            onChange={handleSearch}
          />
          <IoSearch className={styles.searchIcon} />
        </div>
        {loading ? (
          <Loader />
        ) : (
          <div>
            {filteredUsers.length === 0 ? (
              <p>No Users found</p>
            ) : (
              filteredUsers.map((member, index) => {
                const updatedAt = new Date(member.updatedAt);

                const day = String(updatedAt.getUTCDate()).padStart(2, "0");
                const month = String(updatedAt.getUTCMonth() + 1).padStart(
                  2,
                  "0"
                );
                const year = updatedAt.getUTCFullYear();

                const hours = String(updatedAt.getUTCHours()).padStart(2, "0");
                const minutes = String(updatedAt.getUTCMinutes()).padStart(
                  2,
                  "0"
                );
                const seconds = String(updatedAt.getUTCSeconds()).padStart(
                  2,
                  "0"
                );

                const formattedDate = `${day}/${month}/${year}`;
                const formattedTime = `${hours}:${minutes}:${seconds}`;

                return (
                  <div className={style.userElement} key={index}>
                    <div className={style.userContent}>
                      <h3>{member.name}</h3>
                      <span>{member.email}</span> <br />
                      <span>
                        {formattedDate} | {formattedTime}
                      </span>{" "}
                      | <span>{member.authType}</span>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default AdminUser;
