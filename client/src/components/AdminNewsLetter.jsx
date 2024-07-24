import axios from "axios";
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setAllnewsletter } from "../features/newsletter/newsletterSlice";
import { toast, ToastContainer } from "react-toastify";
import style from "../module/adminnews.module.css"
const AdminNewsLetter = () => {
  const dispatch = useDispatch();
  const allNews = useSelector((state) => state.newsletter.allnewsletter);

  useEffect(() => {
    const fetchEmails = async () => {
      try {
        const res = await axios.get(
          `${process.env.REACT_APP_BASE_URL}newsLetter/api/v1/getAllEmails`,
          { withCredentials: true }
        );
        console.log(res);
        dispatch(setAllnewsletter(res.data.data)); 
      } catch (error) {
        console.error("Error fetching emails:", error);
      }
    };

    fetchEmails();
  }, [dispatch]);

  const handleCopy = () => {
    const jsonData = JSON.stringify(allNews, null, 2);
    navigator.clipboard
      .writeText(jsonData)
      .then(() => {
        toast.success("Copied JSON to clipboard",
            {
                autoClose: 1500,
                closeButton: false,}
        );
      })
      .catch((err) => {
        console.error("Error copying text: ", err);
      });
  };

  return (
    <div className={style.wrapper}>
        <ToastContainer />
      <h1>Admin NewsLetter</h1>
      <div>
        {allNews && allNews.length > 0 ? (
          <>
            <pre className={style.jsontext}>{JSON.stringify(allNews, null, 2)}</pre>
            <button className="button" onClick={handleCopy}>Copy JSON</button>
          </>
        ) : (
          <p>No emails found</p>
        )}
      </div>
    </div>
  );
};

export default AdminNewsLetter;
