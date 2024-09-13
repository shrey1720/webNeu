import React, { useEffect, useState } from "react";
import style from "../module/adminlinks.module.css";
import Loader from "./Loader";
import { useDispatch, useSelector } from "react-redux";
import { setAllFeedback } from "../features/feedback/feedbackSlice";
import axios from "axios";
const envAccess = import.meta.env;

const AdminFeedback = () => {
  const [loading, setLoading] = useState(true);
  const dispatch = useDispatch();
  const feedback = useSelector((state) => state.feedback.allFeedback) || [];


    useEffect(() => {
      const fetchFeedback = async () => {
        setLoading(true);
        try {
          const res = await axios.get(
            `${envAccess.VITE_REACT_APP_BASE_URL}feedback/api/v1/getFeedbacks`,
            {
              withCredentials: true,
            }
          );
          dispatch(setAllFeedback(res.data.data));
          setLoading(false);
        } catch (error) {
          setLoading(false);
        }
      };

      fetchFeedback();
    }, [dispatch]);
  return (
    <div className={style.body}>
      {loading ? (
        <Loader />
      ) : (
        <>
          {feedback &&
            feedback.map((link, index) => (
              <div key={index} className={style.element}>
                 <h3>Name: {link.fullName}</h3>
                 <h3>Eventname: {link.eventName}</h3>
                  <h4>email: {link.email}</h4>
                  <h4>Review: {link.review}</h4>
                  <h4>Suggestion: {link.suggestion}</h4>

              </div>
            ))}
        </>
      )}
    </div>
  );
};

export default AdminFeedback;
