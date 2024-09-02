import React, { useState } from "react";
import style from "../module/slider.module.css";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function Slider() {
  const upcomingEvent = useSelector((state) => state.event.upcomingEvent) || [];

  const data = upcomingEvent.map((event) => {
    return {
      image: event.thumbnail,
      text: event.title,
    };
  });

  const [currentIndex, setCurrentIndex] = useState(0);
  const [imageLoaded, setImageLoaded] = useState(false);

  const plusSlides = (step) => {
    const newIndex = (currentIndex + step + data.length) % data.length;
    setCurrentIndex(newIndex);
    setImageLoaded(false); // Reset image loaded status when changing slides
  };

  const handleImageLoad = () => {
    setImageLoaded(true);
  };

  return (
    <div className={style.eventSlider}>
      <h1 className={style.headerSlider}>Upcoming Events</h1>
      {upcomingEvent.length > 0 && (
        <div className={style.card}>
          <Link to="/events">
            <div className={style.imageContainerCard}>
              {!imageLoaded && (
                <div className={style.skeletonImg}></div>
              )}
              <img
                src={data[currentIndex].image}
                alt="Event Thumbnail"
                loading="lazy"
                className={`${style.imgCon2} ${!imageLoaded ? style.hidden : ''}`}
                onLoad={handleImageLoad}
              />
            </div>
            <div className={style.textContainerCard}>
              <h1 className={`${style.textCon2} ${style.paraText}`}>
                {data[currentIndex].text}
              </h1>
            </div>
          </Link>
        </div>
      )}
      <button className={style.prev} onClick={() => plusSlides(-1)}>
        <span className={style.first}>❮</span>
        <span className={style.second}> ❮</span>
      </button>
      <button className={style.next} onClick={() => plusSlides(1)}>
        <span className={style.first_n}>❯</span>
        <span className={style.second_n}>❯</span>
      </button>
    </div>
  );
}

export default Slider;
