import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setAllUsers } from "../features/users/usersSlice";
import { ToastContainer } from "react-toastify";
import style from "../module/adminlinks.module.css";
import Loader from "./Loader";

const AdminUser = () => {
  const [loading, setLoading] = useState(false);
  const dispatch = useDispatch();
  const users = useSelector((state) => state.users.allUsers) || [];

  useEffect(() => {
    const fetchProfiles = async () => {
      setLoading(true);
      try {
        const response = await axios.get(
          `${process.env.REACT_APP_BASE_URL}users/api/v1/getProfiles`,{
            withCredentials: true
          }
        );
       const sortedUsers = response.data.data.sort(
         (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt)
       );
       dispatch(setAllUsers(sortedUsers));
      } catch (error) {
        console.error("Error fetching profiles:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProfiles();
  }, [dispatch]);

  return (
    <>
      <ToastContainer />
      <div className={style.body}>
        {loading ? (
          <Loader />
        ) : (
          <div>
            {users.length === 0 ? (
              <p>No User are added</p>
            ) : (
              users.map((member, index) => {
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
                 date: {formattedDate} | Time:{formattedTime} 
                      </span>{" | "}
                      <span>{member.authType}</span>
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
