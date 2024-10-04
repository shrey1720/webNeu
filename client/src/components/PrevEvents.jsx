import React, { useEffect, useState } from "react";
import style from "../module/previous.module.css";
import { useDispatch, useSelector } from "react-redux";
import {  setPreviousEvent } from "../features/event/eventSlice";
import axios from "axios";
import Loader from "./Loader";
const envAccess = import.meta.env;
import Feedback from "./Feedback";

const PrevEvents = () => {
  const dispatch = useDispatch();
  const [show, setShow] = useState(false);
  const previousEvent = useSelector((state) => state.event.previousEvent);

  const headers = {
    "Content-Type": "application/json",
  };

  const [currentPreviousSlideIndex, setCurrentPreviousSlideIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      try {
        const previousEventsResponse = await axios.post(
          `${envAccess.VITE_REACT_APP_BASE_URL}events/api/v1/getEventsByType`,
          { type: "previous" },
          { headers, withCredentials: true }
        );
        dispatch(setPreviousEvent(previousEventsResponse?.data?.data));
      } catch (error) {
        console.error("Error fetching events:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, [dispatch]);

  const nextPreviousSlide = () => {
    setCurrentPreviousSlideIndex((prevIndex) =>
      prevIndex === filteredEvents.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevPreviousSlide = () => {
    setCurrentPreviousSlideIndex((prevIndex) =>
      prevIndex === 0 ? filteredEvents.length - 1 : prevIndex - 1
    );
  };

  const monthsArr = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEPT",
    "OCT",
    "NOV",
    "DEC",
  ];

  const [checkedIndex, setCheckedIndex] = useState(0);

  const handlePrev = () => {
    if (checkedIndex > 0) setCheckedIndex(checkedIndex - 1);
  };

  const handleNext = () => {
    if (checkedIndex < monthsArr.length - 1) setCheckedIndex(checkedIndex + 1);
  };

  const filteredEvents = previousEvent
    ? previousEvent.filter((event) => {
        const eventMonth = new Date(event.date).getMonth();
        return eventMonth === checkedIndex;
      })
    : [];



  const handleFeedback = () => {
    setShow(true);
  };

  return (
    <div>
      {!show ? (
        <div className={style.outerDiv}>
          {loading ? (
            <Loader />
          ) : (
            <div className={style.secondOuter}>
              <div className={style.calendar}>
                <div className={style.divider}>
                  {monthsArr?.map((item, index) => (
                    <div className={style.circles} key={item}>
                      <div className={style.circBox}>
                        <input
                          className={style.sliderInput}
                          type="radio"
                          name="radio"
                          checked={checkedIndex === index}
                          onChange={() => setCheckedIndex(index)}
                        />
                        <span
                          className={`${style.month} ${
                            checkedIndex === index ? style.visibleMonth : ""
                          }`}
                        >
                          {item}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className={style.small_calendar}>
                <button className={style.prev} onClick={handlePrev}>
                  <span className={style.first}>❮</span>
                  <span className={style.second}>❮</span>
                </button>
                <div>{monthsArr[checkedIndex]}</div>
                <button className={style.next} onClick={handleNext}>
                  <span className={style.first_n}>❯</span>
                  <span className={style.second_n}>❯</span>
                </button>
              </div>

              {filteredEvents.length > 0 ? (
                <div className={style.uslider}>
                  <button className={style.prev} onClick={prevPreviousSlide}>
                    <span className={style.first}>❮</span>
                    <span className={style.second}>❮</span>
                  </button>
                  <div className={style.slider}>
                    <img
                      src={filteredEvents[currentPreviousSlideIndex].thumbnail}
                      alt="filter"
                      loading="lazy"
                      className={style.eventImg}
                    />
                    <div className={style.details}>
                      <div>
                        {filteredEvents[currentPreviousSlideIndex].title}
                      </div>
                      <p>
                        {filteredEvents[currentPreviousSlideIndex].description}
                      </p>

                      <div className={style.bot} onClick={handleFeedback}>
                        <button className={`${style.regBtn} button`}>
                          Feedback
                        </button>
                      </div>
                    </div>
                  </div>
                  <button className={style.next} onClick={nextPreviousSlide}>
                    <span className={style.first_n}>❯</span>
                    <span className={style.second_n}>❯</span>
                  </button>
                </div>
              ) : (
                <div className={style.NoEvent}>
                  No Event in {monthsArr[checkedIndex]}
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <Feedback eventId={filteredEvents[currentPreviousSlideIndex]._id} setShow={setShow}/>
      )}
    </div>
  );
};

export default PrevEvents;
