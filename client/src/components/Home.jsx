import React from "react";
import style from "../module/home.module.css";
import images from "../assets/images";
const Home = () => {
  return (
    <>
      {/* <canvas id="canvas" /> */}
      <div className={style.container-home}>
        <div className={style.title1} id="title1">
          <span>Welcome to</span> <br />
          <b className={style.title2}>Neuralize</b>
        </div>
        <div className={style.explore}>
          <button
            className={style.button-explore}
            id="explore"
            onclick="scrollToImage()"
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
      <div className={style.second-part} id="second-part">
        <div className={style.image-container} id="second-image">
          <div className={style.text-overlay}>
            <p className={style.para-text}>
              mann Lorem ipsum dolor, sit amet consectetur adipisicin Lorem
              ipsum dolor sit amet consectetur, adipisicing elit. Quod autem
              natus quae, debitis quibusdam eum doloribus aut fugiat repellendus
              iusto?..
            </p>
          </div>
          <img className={style.para-img} src={images.hacker} alt="" />
        </div>
        <div className={style.text-overlay1}>
          <div className={style.inside-text}>
            <div>
              <p className={style.para-text}>total user:</p>
              <p id="counter1">0</p>
            </div>
            <div className={style.separator-left} />
            <div>
              <p className={style.para-text}>total visitor:</p>
              <p id="counter2">0</p>
            </div>
            <div className={style.separator-right} />
            <div>
              <p className={style.para-text}>total members:</p>
              <p id="counter3">0</p>
            </div>
          </div>
        </div>
        <div className={style.slider-home}>
          <div className={style.slider-content}>
            <p className={`${style.text-con} ${style.para-text}`} >Your text here Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam exercitationem, dolorem inventore suscipit facere laborum, similique aperiam sapiente omnis vitae ad odit. A, alias dolore? Quod repellat ea illo aliquid?</p>

            <img src={images.hacker} alt="img" className={style.img-con} />
          </div>
          <div className={style.dots}>
            <div className={style.dot-container}>
              <span className={style.dot} onclick="currentSlide(0)">
                ⦿
              </span>
              <span className={style.dot} onclick="currentSlide(1)">
                ⦿
              </span>
              <span className={style.dot} onclick="currentSlide(2)">
                ⦿
              </span>
            </div>
          </div>
        </div>
        <div className={style.event-slider}>
          <div className={style.card}>
            <div className={style.image-container-card}>
              <img src={images.BGLive} alt="Your Image" className={style.img-con2} />
            </div>
            <div className={style.text-container-card}>
              <p className={`${style.text-con2} ${para-text}`}>Your text here</p>
            </div>
          </div>
          <button className={style.prev} onclick="plusSlides(-1)">
            <span className={style.first}>❮</span>
            <span className={style.second}> ❮</span>
          </button>
          <button className={style.next} onclick="plusSlides(1)">
            <span className={style.first-n}>❯</span>
            <span className={style.second-n}>❯</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Home;
