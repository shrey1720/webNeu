import React from 'react'
import style from '../module/slider.module.css'
import images from "../assets/images";

function Slider() {
  return (
    <div className={style.event_slider}>
      <div className={style.card}>
        <div className={style.image_container_card}>
          <img
            src={images.BGLive}
            alt="Your Image"
            className={style.img_con2}
          />
        </div>
        <div className={style.text_container_card}>
          <p className={`${style.text_con2} ${style.para_text}`}>
            Your text here
          </p>
        </div>
      </div>
      {/* <button className={style.prev} onClick="plusSlides(-1)">
        <span className={style.first}>❮</span>
        <span className={style.second}> ❮</span>
      </button>
      <button className={style.next} onClick="plusSlides(1)">
        <span className={style.first_n}>❯</span>
        <span className={style.second_n}>❯</span>
      </button> */}
    </div>
  );
}

export default Slider