import React, { useState } from "react";
import style from "../module/slider.module.css";
import images from "../assets/images";

function Slider() {
  const data = [
    {
      image: images.BGLive,
      text: "Your text here",
    },
    {
      image: images.Logo_color,
      text: "Your text here",
    },
    {
      image: images.BGLive,
      text: "Your text here",
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  const plusSlides = (step) => {
    const newIndex = (currentIndex + step + data.length) % data.length;
    setCurrentIndex(newIndex);
  };

  return (
    <div className={style.eventSlider}>
      <div className={style.card}>
        <div className={style.imageContainerCard}>
          <img
            src={data[currentIndex].image}
            alt="Your Image"
            className={style.imgCon2}
          />
        </div>
        <div className={style.textContainerCard}>
          <p className={`${style.textCon2} ${style.paraText}`}>
            {data[currentIndex].text}
          </p>
        </div>
      </div>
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
