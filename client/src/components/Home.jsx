import React from "react";
import "./home.css";
import images from "../assets/images";
const Home = () => {
  return (
    <>
      {/* <canvas id="canvas" /> */}
      <div className="container-home">
        <div className="title1" id="title1">
          <span>Welcome to</span> <br />
          <b className="title2">Neuralize</b>
        </div>
        <div className="explore">
          <button
            className="button-explore"
            id="explore"
            onclick="scrollToImage()"
          >
            Explore →
          </button>
        </div>
        <div className="boy" id="boy">
          <img
            src={images.robot}
            alt="image"
            className="image"
            id="boy-image"
          />
        </div>
      </div>
      <div className="second-part" id="second-part">
        <div className="image-container" id="second-image">
          <div className="text-overlay">
            <p className="para-text">
              mann Lorem ipsum dolor, sit amet consectetur adipisicin Lorem
              ipsum dolor sit amet consectetur, adipisicing elit. Quod autem
              natus quae, debitis quibusdam eum doloribus aut fugiat repellendus
              iusto?..
            </p>
          </div>
          <img className="para-img" src={images.hacker} alt="" />
        </div>
        <div className="text-overlay1">
          <div className="inside-text">
            <div>
              <p className="para-text">total user:</p>
              <p id="counter1">0</p>
            </div>
            <div className="separator-left" />
            <div>
              <p className="para-text">total visitor:</p>
              <p id="counter2">0</p>
            </div>
            <div className="separator-right" />
            <div>
              <p className="para-text">total members:</p>
              <p id="counter3">0</p>
            </div>
          </div>
        </div>
        <div className="slider-home">
          <div className="slider-content">
            <p className="text-con para-text" >Your text here Lorem ipsum dolor sit amet consectetur adipisicing elit. Aliquam exercitationem, dolorem inventore suscipit facere laborum, similique aperiam sapiente omnis vitae ad odit. A, alias dolore? Quod repellat ea illo aliquid?</p>

            <img src={images.hacker} alt="img" className="img-con" />
          </div>
          <div className="dots">
            <div className="dot-container">
              <span className="dot" onclick="currentSlide(0)">
                ⦿
              </span>
              <span className="dot" onclick="currentSlide(1)">
                ⦿
              </span>
              <span className="dot" onclick="currentSlide(2)">
                ⦿
              </span>
            </div>
          </div>
        </div>
        <div className="event-slider">
          <div className="card">
            <div className="image-container-card">
              <img src={images.BGLive} alt="Your Image" className="img-con2" />
            </div>
            <div className="text-container-card">
              <p className="text-con2 para-text">Your text here</p>
            </div>
          </div>
          <button className="prev" onclick="plusSlides(-1)">
            <span className="first">❮</span>
            <span className="second"> ❮</span>
          </button>
          <button className="next" onclick="plusSlides(1)">
            <span className="first-n">❯</span>
            <span className="second-n">❯</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Home;
