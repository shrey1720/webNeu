import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setAllUsers } from "../features/users/usersSlice";
import { ToastContainer } from "react-toastify";
import style from "../module/eventpanel.module.css";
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

        dispatch(setAllUsers(response.data.data));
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
      <div className={style.team_container}>
        {loading ? (
          <Loader />
        ) : (
          <div className={style.team_members}>
            {users.length === 0 ? (
              <p>No User are added</p>
            ) : (
              users.map((member, index) => (
                <div className={style.profile_card} key={index}>
                  <div className={style.img}>
                    <img src={member.profilePicture} alt={member.name} />
                  </div>
                  <div className={style.caption}>
                    <h3>{member.name}</h3>
                    <p>{member.email}</p>
                    <p>{member.authType}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </>
  );
};

export default AdminUser;
