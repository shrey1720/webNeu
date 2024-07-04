import React from "react";
import style from "../module/previous.module.css";
import images from "../assets/images";
import { Link } from "react-router-dom";
const PrevEvents = () => {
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
  return (
    <div className={style.outerDiv}>
      <div className={style.head}>Previous Events</div>
      <div className={style.secondOuter}>
        <div className={style.calendar}>
          <div className={style.divider}>
            {monthsArr.map((item) => (
              <div className={style.circles} key={item}>
                <div className={style.circBox}>
                  <div className={style.circ}></div>
                  <span className={style.month}>{item}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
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
                nisi, atque optio ipsam laboriosam temporibus praesentium nobis
                libero impedit voluptate expedita iste tempore cum officiis,
                molestiae, rem eaque! Odio provident voluptates eveniet pariatur
                repellat, molestias repellendus possimus cupiditate. Eum
                exercitationem laborum quaerat, suscipit iste minima temporibus
                obcaecati libero reprehenderit explicabo deserunt. Error
                accusamus temporibus perspiciatis? Nam perspiciatis omnis,
                laboriosam aut ipsam possimus consequatur itaque ratione
                laudantium placeat. Sint.
              </p>
              <div className={style.bot}>
                <button className={style.regBtn}>Register</button>
              </div>
            </div>
          </div>
          <button className={style.next} onclick="plusSlides(1)">
            <span className={style.first_n}>❯</span>
            <span className={style.second_n}>❯</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default PrevEvents;
