import React, { useState } from "react";
import style from "../module/home.module.css";
import images from "../assets/images";
import Home from "./Home";
// import Navbar from "./Navbar";
// import Slider from "./Slider";
const LendingPage = () => {
    const [isVisible, setIsVisible] = useState(false);

  return (
    <>
      {!isVisible &&
      <div className={style.homecon}>
        {/* <canvas id="canvas" /> */}
        <div className={style.container_home}>
          <div className={style.title1} id="title1">
            <span>Welcome to</span> <br />
            <b className={style.title2}>Neuralize</b>
          </div>
          <div className={style.explore}>
            <button
              className={style.button_explore}
              id="explore"
              onClick={() => setIsVisible(true)}
            >
              Explore →
            </button>
          </div>
          <div className={style.boy} id="boy">
            <img
              src={images.robot}
              alt="image"
              className={style.image}
              id="boy-image"
            />
          </div>
        </div>
        </div>}

        {isVisible && <Home />}

    </>
  );
};

export default LendingPage;
