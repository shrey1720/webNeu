import React, { useRef, useState } from "react";
import style from "../module/feedback.module.css";
import { FaStar } from "react-icons/fa6";
import axios from "axios";
import Loader from "./Loader";
import { toast, ToastContainer } from "react-toastify";
import { IoChevronBackCircle } from "react-icons/io5";
const envAccess = import.meta.env;

const Feedback = ({eventId, setShow}) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [loading, setLoading] = useState(false);

  const branchRef = useRef();

  const rateItem = (rate) => {
    setRating(rate);
  };

  const nameRef = useRef("");
  const emailRef = useRef("");
  const messageRef = useRef("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setLoading(true);

    const fullName = nameRef.current.value;
    const email = emailRef.current.value;
    const suggestion = messageRef.current.value;
    const branch = branchRef.current.value;

    axios
      .post(
        `${envAccess.VITE_REACT_APP_BASE_URL}feedback/api/v1/createFeedback`,
        {
          fullName,
          email,
          suggestion,
          branch,
          event:eventId,
          review: rating,
        },
        { withCredentials: true }
      )
      .then((res) => {
        setLoading(false);
        if (res?.data?.success) {
          toast.success(res?.data?.message, {
            autoClose: 1500,
            closeButton: false,
            onClose: () => {
              setShow(false);
            }
          });
        } else {
          toast.error(res?.data?.message, {
            autoClose: 1500,
            closeButton: false,
          });
        }
      })
      .catch((error) => {
        setLoading(false);
        toast.error(error?.response?.data?.message, {
          autoClose: 1500,
          closeButton: false,
        });
      });
  };

  if (loading) {
    return <Loader />;
  }
  const handleBack = () => {
    setShow(false);
  }

  return (
    <>
      <ToastContainer />

      <div className={style.outerbody}>
        <div className={style.mainOuter}>
          <header>
            <h1 id="title" className={`${style.textCenter} ${style.h1}`}>
              We appreciate your valuable feedback.
            </h1>
          </header>
          <form
            id="survey-form"
            className={style.form1}
            onSubmit={handleSubmit}
          >
            <button className={style.backButton} onClick={handleBack}>
              <IoChevronBackCircle />
            </button>
            <fieldset>
              <label
                id="name_and_surname-label"
                htmlFor="name_and_surname"
                className={style.label1}
              >
                Name
              </label>
              <input
                ref={nameRef}
                id="name_and_surname"
                type="text"
                placeholder="Your answer"
                required
                className={style.formControl}
              />
            </fieldset>
            <fieldset>
              <label id="email-label" htmlFor="email" className={style.label1}>
                Email
              </label>
              <input
                ref={emailRef}
                id="email"
                type="email"
                placeholder="Your answer"
                required
                className={style.formControl}
              />
            </fieldset>
            <fieldset>
              <label
                id="branch-label"
                htmlFor="branch"
                className={style.label1}
              >
                Branch
              </label>
              <select
                ref={branchRef}
                id="branch"
                className={style.formControl}
                required
              >
                <option value="">Select Branch</option>
                <option value="CSE">Computer Science Engineering</option>
                <option value="IT">Information Technology</option>
                <option value="ECE">
                  Electronics and Communication Engineering
                </option>
                <option value="Computer Applications">
                  Computer Applications
                </option>
                <option value="others">others</option>
              </select>
            </fieldset>
            <fieldset>
              <p className={style.pform}>
                Any comments, questions or suggestions?
              </p>
              <textarea
                ref={messageRef}
                id="comments"
                name="comments"
                placeholder="Your answer"
                className={style.inputTextarea}
              ></textarea>
            </fieldset>
            <fieldset>
              <p className={style.rateTit}>
                How much would you like to rate us?
              </p>
              <div className={style.starRating}>
                {[...Array(5)].map((star, index) => {
                  const ratingValue = index + 1;
                  return (
                    <div
                      key={index}
                      className={`${style.starButton} ${
                        ratingValue <= (hover || rating) ? style.hover : ""
                      }`}
                      onClick={() => rateItem(ratingValue)}
                      onMouseEnter={() => setHover(ratingValue)}
                      onMouseLeave={() => setHover(rating)}
                    >
                      <FaStar />
                    </div>
                  );
                })}
              </div>
            </fieldset>
            <fieldset>
              <button type="submit" id="submit" className={`button ${style.submitButton}`}>
                Submit
              </button>
            </fieldset>
          </form>
        </div>
      </div>
    </>
  );
};

export default Feedback;
