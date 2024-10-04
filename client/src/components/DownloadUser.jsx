import React, { useEffect, useState } from "react";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import style from "../module/downloadUser.module.css";
import Button from "./Button";
const envAccess = import.meta.env;

const DownloadUser = () => {
  const [filteredUsers, setFilteredUsers] = useState([]);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get(
          `${envAccess.VITE_REACT_APP_BASE_URL}users/api/v1/getProfiles`,
          { withCredentials: true }
        );

        // Filter users with valid names and emails
        const validUsers = res?.data?.data?.filter(
          (item) => item.name && item.name.trim() !== "" && item.email
        );

        setFilteredUsers(validUsers);
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };

    fetchUsers();
  }, []);

  const handleCopy = () => {
    // Map users to include only name and email
    const formattedUsers = filteredUsers.map((item) => ({
      name: item.name,
      email: item.email,
    }));

    const jsonData = JSON.stringify(formattedUsers, null, 2);

    navigator.clipboard
      .writeText(jsonData)
      .then(() => {
        toast.success("Copied JSON to clipboard", {
          autoClose: 1500,
          closeButton: false,
        });
      })
      .catch((err) => {
        console.error("Error copying text: ", err);
      });
  };

  return (
    <div className={style.wrapper}>
      <ToastContainer />
      <h1 className={style.title}>Filtered Users</h1>
      <div className={style.content}>
        {filteredUsers && filteredUsers.length > 0 ? (
          <>
            <pre className={style.jsonText}>
              {JSON.stringify(
                filteredUsers.map((item) => ({
                  name: item.name,
                  email: item.email,
                })),
                null,
                2
              )}
            </pre>
            <button className="button" onClick={handleCopy}>
              Copy JSON
            </button>
          </>
        ) : (
          <p className={style.noUsers}>No users found</p>
        )}
      </div>
    </div>
  );
};

export default DownloadUser;
