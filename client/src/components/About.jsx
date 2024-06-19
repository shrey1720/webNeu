import React from "react";
import style from "../module/about.module.css";

const sections = [
  {
    head: "About Neuralize",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi in, fugiat, deleniti beatae dolores aut et sunt maiores eius nesciunt debitis tenetur recusandae officia quos non minima temporibus reiciendis assumenda! Nobis provident laborum dolor iusto ducimus nulla assumenda nostrum earum obcaecati quisquam atque reiciendis soluta perferendis dolorem exercitationem iure, odit repudiandae ratione in fugiat ex esse iste! Nostrum, ut sunt?",
    tag: "The Rise",
    image: "image",
    headClass: style.head,
    contentClass: style.abt1,
    tagClass: style.tag1,
    imageClass: style.abt11,
  },
  {
    head: "",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi in, fugiat, deleniti beatae dolores aut et sunt maiores eius nesciunt debitis tenetur recusandae officia quos non minima temporibus reiciendis assumenda! Nobis provident laborum dolor iusto ducimus nulla assumenda nostrum earum obcaecati quisquam atque reiciendis soluta perferendis dolorem exercitationem iure, odit repudiandae ratione in fugiat ex esse iste! Nostrum, ut sunt?",
    tag: "The Purpose",
    image: "image",
    contentClass: style.abt2,
    tagClass: style.tag2,
    imageClass: style.abt21,
  },
  {
    head: "",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi in, fugiat, deleniti beatae dolores aut et sunt maiores eius nesciunt debitis tenetur recusandae officia quos non minima temporibus reiciendis assumenda! Nobis provident laborum dolor iusto ducimus nulla assumenda nostrum earum obcaecati quisquam atque reiciendis soluta perferendis dolorem exercitationem iure, odit repudiandae ratione in fugiat ex esse iste! Nostrum, ut sunt?",
    tag: "The Future",
    image: "image",
    contentClass: style.abt3,
    tagClass: style.tag3,
    imageClass: style.abt31,
  },
  {
    head: "",
    content:
      "Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi in, fugiat, deleniti beatae dolores aut et sunt maiores eius nesciunt debitis tenetur recusandae officia quos non minima temporibus reiciendis assumenda! Nobis provident laborum dolor iusto ducimus nulla assumenda nostrum earum obcaecati quisquam atque reiciendis soluta perferendis dolorem exercitationem iure, odit repudiandae ratione in fugiat ex esse iste! Nostrum, ut sunt?",
    tag: "The Owners",
    image: "image",
    contentClass: style.abt4,
    tagClass: style.tag4,
    imageClass: style.abt41,
  },
];

const About = () => {
  return (
    <div className={style.aboutBody}>
      <div className={style.outer}>
        <div className={style.divide}>
          <div className={style.aboutBlock}>
            {sections.map((section, index) => (
              <div
                key={index}
                className={
                  index === 0 ? style.abtContainer1 : style.abtContainer
                }
              >
                {section.head && (
                  <div className={section.headClass}>{section.head}</div>
                )}
                <div className={section.imageClass}>{section.image}</div>
                <div className={section.tagClass}>{section.tag}</div>
                <div className={section.contentClass}>{section.content}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
