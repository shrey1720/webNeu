import React from "react";
import style from "../module/event.module.css";
import images from "../assets/images";
import { Link } from "react-router-dom";
import Button from "./Button";

const Events = () => {
  return (
    <div className={style.outerDiv}>
      <div className="teamTitle">
        <span className="visibility">Events</span>
      </div>
      <div className={style.secondOuter}>
        <div className={style.upcome}>
          <span className={style.utitle}>Upcoming Events</span>
          <div className={style.uslider}>
            <button className={style.prev} onclick="plusSlides(-1)">
              <span className={style.first}>❮</span>
              <span className={style.second}> ❮</span>
            </button>
            <div className={style.slider}>
              <img src={images.event} alt="" className={style.eventImg} />
              <div className={style.details}>
                <div>Learn AI/ML</div>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Modi
                  ad quaerat necessitatibus dolor aliquam quibusdam! Sapiente
                  necessitatibus ab beatae molestias, alias provident similique,
                  assumenda, enim iure facilis officia laboriosam est. Voluptas
                  nisi, atque optio ipsam laboriosam temporibus praesentium
                  nobis libero impedit voluptate expedita iste tempore cum
                  officiis, molestiae, rem eaque! Odio provident voluptates
                  eveniet pariatur repellat, molestias repellendus possimus
                  cupiditate. Eum exercitationem laborum quaerat, suscipit iste
                  minima temporibus obcaecati libero reprehenderit explicabo
                  deserunt. Error accusamus temporibus perspiciatis? Nam
                  perspiciatis omnis, laboriosam aut ipsam possimus consequatur
                  itaque ratione laudantium placeat. Sint.
                </p>
                <div className={style.bot}>
                  <div className={style.regBtn}>
                    <Button>Register</Button>
                  </div>
                  <div>12:36:54</div>
                </div>
              </div>
            </div>
            <button className={style.next} onclick="plusSlides(1)">
              <span className={style.first_n}>❯</span>
              <span className={style.second_n}>❯</span>
            </button>
          </div>
        </div>

        <div className={style.recent}>
          <span className={style.rtitle}>Recent Events</span>
          <div className={style.rslider}>
            <button className={style.prev} onclick="plusSlides(-1)">
              <span className={style.first}>❮</span>
              <span className={style.second}> ❮</span>
            </button>
            <div className={style.slider}>
              <img src={images.event} alt="" className={style.eventImg} />
              <div className={style.details}>
                <div>Learn AI/ML</div>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipisicing elit. Modi
                  ad quaerat necessitatibus dolor aliquam quibusdam! Sapiente
                  necessitatibus ab beatae molestias, alias provident similique,
                  assumenda, enim iure facilis officia laboriosam est. Voluptas
                  nisi, atque optio ipsam laboriosam temporibus praesentium
                  nobis libero impedit voluptate expedita iste tempore cum
                  officiis, molestiae, rem eaque! Odio provident voluptates
                  eveniet pariatur repellat, molestias repellendus possimus
                  cupiditate. Eum exercitationem laborum quaerat, suscipit iste
                  minima temporibus obcaecati libero reprehenderit explicabo
                  deserunt. Error accusamus temporibus perspiciatis? Nam
                  perspiciatis omnis, laboriosam aut ipsam possimus consequatur
                  itaque ratione laudantium placeat. Sint.
                </p>
                <div className={style.bot}>
                  <div className={style.regBtn}>
                    <Button>Register</Button>
                  </div>
                </div>
              </div>
            </div>
            <button className={style.next} onclick="plusSlides(1)">
              <span className={style.first_n}>❯</span>
              <span className={style.second_n}>❯</span>
            </button>
          </div>
        </div>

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
    </div>
  );
};

export default Events;
