import React, { useEffect, useState } from "react";
import style from "../module/event.module.css";
import images from "../assets/images";
import { Link, Navigate, useNavigate } from "react-router-dom";
import Button from "./Button";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setRecentEvent, setUpcomingEvent } from "../features/event/eventSlice";
import Loader from "./Loader";
import { Helmet } from 'react-helmet-async';

const Events = () => {
  const dispatch = useDispatch();
  const isLoggedIn = useSelector((state) => state.user.isLoggedIn);

  const upcomingEvent = useSelector((state) => state.event.upcomingEvent) || [];
  const recentEvent = useSelector((state) => state.event.recentEvent) || [];

  const [currentUpcomingSlideIndex, setCurrentUpcomingSlideIndex] = useState(0);
  const [currentRecentSlideIndex, setCurrentRecentSlideIndex] = useState(0);
  const [loading, setLoading] = useState(true);
  const [remainingTime, setRemainingTime] = useState(null);

  const headers = {
    "Content-Type": "application/json",
  };

  useEffect(() => {
    const fetchEvents = async () => {
      setLoading(true);
      try {
        const upcomingEventsResponse = await axios.post(
          `${process.env.REACT_APP_BASE_URL}events/api/v1/getEventsByType`,
          { type: "upcoming" },
          { headers, withCredentials: true }
        );
        dispatch(setUpcomingEvent(upcomingEventsResponse.data.data));

        const recentEventsResponse = await axios.post(
          `${process.env.REACT_APP_BASE_URL}events/api/v1/getEventsByType`,
          { type: "current" },
          { headers, withCredentials: true }
        );
        dispatch(setRecentEvent(recentEventsResponse.data.data));
        setLoading(false);
      } catch (error) {
        console.error("Error fetching events:", error);
        setLoading(false);
      }
    };

    fetchEvents();
  }, [dispatch]);

  useEffect(() => {
    if (upcomingEvent.length > 0) {
      const eventDate = new Date(upcomingEvent[currentUpcomingSlideIndex].date);
      const now = new Date();
      const difference = eventDate.getTime() - now.getTime();

      const interval = setInterval(() => {
        const updatedDifference = eventDate.getTime() - new Date().getTime();
        if (updatedDifference <= 0) {
          clearInterval(interval);
          setRemainingTime(null);
        } else {
          setRemainingTime(updatedDifference);
        }
      }, 1000);

      return () => clearInterval(interval);
    }
  }, [currentUpcomingSlideIndex, upcomingEvent]);

  const nextUpcomingSlide = () => {
    setCurrentUpcomingSlideIndex((prevIndex) =>
      prevIndex === upcomingEvent.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevUpcomingSlide = () => {
    setCurrentUpcomingSlideIndex((prevIndex) =>
      prevIndex === 0 ? upcomingEvent.length - 1 : prevIndex - 1
    );
  };

  const nextRecentSlide = () => {
    setCurrentRecentSlideIndex((prevIndex) =>
      prevIndex === recentEvent.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevRecentSlide = () => {
    setCurrentRecentSlideIndex((prevIndex) =>
      prevIndex === 0 ? recentEvent.length - 1 : prevIndex - 1
    );
  };

  const formatTime = (time) => {
    if (time === null) return "Event Ended";

    const seconds = Math.floor((time / 1000) % 60);
    const minutes = Math.floor((time / (1000 * 60)) % 60);
    const hours = Math.floor((time / (1000 * 60 * 60)) % 24);
    const days = Math.floor(time / (1000 * 60 * 60 * 24));

    return `${days}:${hours}:${minutes}:${seconds}`;
  };

  const navigate = useNavigate();
  const handleRegister = (event) => {
    if (isLoggedIn) {
      if (event === "upcoming") {
        window.open(
          upcomingEvent[currentUpcomingSlideIndex].registrationLink,
          "_blank"
        );
      } else {
        window.open(
          recentEvent[currentRecentSlideIndex].registrationLink,
          "_blank"
        );
      }
    } else {
      navigate("/auth/login");
    }
  };

  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "url": "https://neuralize.in/events",
    "name": "events",
    "description": "Stay updated on upcoming Neuralize Club events, workshops, and meetups focused on Python and AI/ML advancements.",
    "potentialAction": [
            {
              "@type": "SearchAction",
              "target": {
                "@type": "EntryPoint",
                "urlTemplate": "https://neuralize.in/events/search?q={search_term_string}"
              },
              "query-input": "required name=search_term_string"
            }
          ]
  };

  return (
    <div className={style.outerDiv}>
      <Helmet>
        <title>Events</title>
        <meta name="description" content="Stay updated on upcoming Neuralize Club events, workshops, and meetups focused on Python and AI/ML advancements."></meta>
        <meta name="keywords" content=" neuralize club events ,neuralize events, events neuralize, neuralize event, event neuralize, events in neuralize, event in neuralize, ai events in neuralize, latest neuralize events, ai events in msu"></meta>
        <meta property="og:title" content="Events - Neuralize Club"></meta>
        <meta property="og:description" content="Stay updated on upcoming Neuralize club events, workshops, and meetups focused on Python and AI/ML advancements."></meta>
        <meta property="og:url" content="https://neuralize.in/events"></meta>
        <meta name="twitter:title" content="Events"/>
        <meta name="twitter:description" content="Stay updated on upcoming Neuralize club events, workshops, and meetups focused on Python and AI/ML advancements." />
        <link rel="canonical" href="https://neuralize.in/events"></link>
        <script type="application/ld+json">
          {JSON.stringify(jsonLdData)}
        </script>
        <script type="application/ld+json">
        {`
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Neuralize Club",
              "item": "https://neuralize.in/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "Events",
              "item": "https://neuralize.in/events"
            }
          ]
        }
        `}
      </script>
      </Helmet>
      {loading ? (
        <Loader />
      ) : (
        <>
          <div className="teamTitle">
            <span className="visibility">Events</span>
          </div>
          <div className={style.secondOuter}>
            {upcomingEvent.length > 0 || recentEvent.length > 0 ? (
              <>
                <div className={style.upcome}>
                  <span className={style.utitle}>Upcoming Events</span>
                  <div className={style.uslider}>
                    <button className={style.prev} onClick={prevUpcomingSlide}>
                      <span className={style.first}>❮</span>
                      <span className={style.second}>❮</span>
                    </button>
                    {upcomingEvent.length > 0 ? (
                      <div className={style.slider}>
                        <img
                          src={
                            upcomingEvent[currentUpcomingSlideIndex].thumbnail
                          }
                          alt="upcoming event"
                          loading="lazy"
                          className={style.eventImg}
                        />
                        <div className={style.details}>
                          <div>
                            {upcomingEvent[currentUpcomingSlideIndex].title}
                          </div>
                          <p>
                            {
                              upcomingEvent[currentUpcomingSlideIndex]
                                .description
                            }
                          </p>
                          <div
                            className={style.bot}
                            onClick={() => handleRegister("upcoming")}
                          >
                            <div className={style.regBtn}>
                              <Button>Register</Button>
                            </div>
                            <div>{formatTime(remainingTime)}</div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <h1>No upcoming Events</h1>
                    )}
                    <button className={style.next} onClick={nextUpcomingSlide}>
                      <span className={style.first_n}>❯</span>
                      <span className={style.second_n}>❯</span>
                    </button>
                  </div>
                </div>

                <div className={style.recent}>
                  <span className={style.rtitle}>Recent Events</span>
                  <div className={style.rslider}>
                    <button className={style.prev} onClick={prevRecentSlide}>
                      <span className={style.first}>❮</span>
                      <span className={style.second}>❮</span>
                    </button>
                    {recentEvent.length > 0 ? (
                      <div className={style.slider}>
                        <img
                          src={recentEvent[currentRecentSlideIndex].thumbnail}
                          alt="recent event"
                          loading="lazy"
                          className={style.eventImg}
                        />
                        <div className={style.details}>
                          <div>
                            {recentEvent[currentRecentSlideIndex].title}
                          </div>
                          <p>
                            {recentEvent[currentRecentSlideIndex].description}
                          </p>
                          <div
                            className={style.bot}
                            onClick={() => handleRegister("recent")}
                          >
                            <div className={style.regBtn}>
                              <Button>Register</Button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ) : (
                      <h1>No recent Events</h1>
                    )}
                    <button className={style.next} onClick={nextRecentSlide}>
                      <span className={style.first_n}>❯</span>
                      <span className={style.second_n}>❯</span>
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className={style.comingSoon}>
                <h1>coming soon...</h1>
              </div>
            )}
            <Link to="/events/previous" className={style.linkin}>
              <div className={style.previous}>
                <span className={style.tit}>Previous Events</span>
                <button className={style.next}>
                  <span className={style.first_n}>❯</span>
                  <span className={style.second_n}>❯</span>
                </button>
              </div>
            </Link>
          </div>
        </>
      )}
    </div>
  );
};

export default Events;
