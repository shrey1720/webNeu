import React from "react";
import style from "../module/home.module.css";
import images from "../assets/images";
import Navbar from "./Navbar";
import Slider from "./Slider";
import Footer from "./Footer";
const Home = () => {
  return (
    <div className={style.second_part} id="second-part">
      <div>
        <div className={style.image_container} id="second-image">
          <div className={style.text_overlay}>
            <p className={style.para_text}>
              mann Lorem ipsum dolor, sit amet consectetur adipisicin Lorem
              ipsum dolor sit amet consectetur, adipisicing elit. Quod autem
              natus quae, debitis quibusdam eum doloribus aut fugiat repellendus
              iusto?..
            </p>
          </div>
          <img className={style.para_img} src={images.hacker} alt="" />
        </div>

        <Navbar />
      </div>

      <div className={style.text_overlay1}>
        <div className={style.inside_text}>
          <div>
            <p className={style.para_text}>total user:</p>
            <p id="counter1">0</p>
          </div>
          <div className={style.separator_left} />
          <div>
            <p className={style.para_text}>total visitor:</p>
            <p id="counter2">0</p>
          </div>
          <div className={style.separator_right} />
          <div>
            <p className={style.para_text}>total members:</p>
            <p id="counter3">0</p>
          </div>
        </div>
      </div>
      <div className={style.slider_home}>
        <div className={style.slider_content}>
          <p className={`${style.text_con} ${style.para_text}`}>
            Your text here Lorem ipsum dolor sit amet consectetur adipisicing
            elit. Aliquam exercitationem, dolorem inventore suscipit facere
            laborum, similique aperiam sapiente omnis vitae ad odit. A, alias
            dolore? Quod repellat ea illo aliquid?
          </p>

          <img src={images.hacker} alt="img" className={style.img_con} />
        </div>
        <div className={style.dots}>
          <div className={style.dot_container}>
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

      <Slider />
      <Footer />
    </div>
  );
};

export default Home;
