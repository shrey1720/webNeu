import React, {  useState } from "react";
import style from "../module/previous.module.css";
import images from "../assets/images";
import Button from "./Button";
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
    "SEP",
    "OCT",
    "NOV",
    "DEC",
  ];
  const eventsData = [
    {
      title: "Event in January",
      description:
        "The rapid advancement of technology has revolutionized our daily lives. From smartphones that connect us to the world, to artificial intelligence that anticipates our needs, the digital age has brought about unprecedented convenience. However, with these advancements come new challenges, such as concerns about privacy and the digital divide. As we navigate this ever-evolving landscape, it's crucial to balance innovation with ethical considerations. Ultimately, technology's impact on society will depend on how responsibly we harness its potential.",
      image: images.hacker,
    },
    {
      title: "Event in February",
      description:
        "Education is the cornerstone of personal and societal growth. It equips individuals with the knowledge and skills needed to navigate the complexities of life and fosters critical thinking. As the world becomes increasingly interconnected, a well-rounded education that includes cultural awareness and adaptability is more important than ever. Investing in education not only empowers individuals but also drives economic development and social progress. Continuous learning and innovation in educational methods are key to addressing the challenges of the future.",
      image: images.event,
    },
    {
      title: "Event in March",
      description:
        "Nature's beauty is both awe-inspiring and humbling. Majestic mountains, lush forests, and serene lakes offer a sanctuary from the hustle and bustle of modern life. The intricate ecosystems within these environments highlight the delicate balance of life. Protecting these natural wonders is essential for preserving biodiversity and ensuring that future generations can experience their splendor. By fostering a deeper connection with nature, we can inspire more sustainable living practices and a greater appreciation for our planet",
      image: images.hacker,
    },
    {
      title: "Event in April",
      description:
        "Health and wellness are fundamental to a fulfilling life. Achieving a balance between physical fitness, mental health, and emotional well-being requires a holistic approach. Regular exercise, a balanced diet, and mindfulness practices can significantly enhance one's quality of life. Additionally, access to healthcare and mental health support is crucial for addressing both acute and chronic conditions. Prioritizing self-care and wellness not only improves individual health but also contributes to a more resilient and productive society.",
      image: images.Logo_color,
    },
    {
      title: "Event in May",
      description:
        "Health and wellness are fundamental to a fulfilling life. Achieving a balance between physical fitness, mental health, and emotional well-being requires a holistic approach. Regular exercise, a balanced diet, and mindfulness practices can significantly enhance one's quality of life. Additionally, access to healthcare and mental health support is crucial for addressing both acute and chronic conditions. Prioritizing self-care and wellness not only improves individual health but also contributes to a more resilient and productive society.",
      image: images.hacker,
    },
    {
      title: "Event in June",
      description:
        "The rapid advancement of technology has revolutionized our daily lives. From smartphones that connect us to the world, to artificial intelligence that anticipates our needs, the digital age has brought about unprecedented convenience. However, with these advancements come new challenges, such as concerns about privacy and the digital divide. As we navigate this ever-evolving landscape, it's crucial to balance innovation with ethical considerations. Ultimately, technology's impact on society will depend on how responsibly we harness its potential.",
      image: images.Logo_color,
    },
    {
      title: "Event in July",
      description:
        "DHealth and wellness are fundamental to a fulfilling life. Achieving a balance between physical fitness, mental health, and emotional well-being requires a holistic approach. Regular exercise, a balanced diet, and mindfulness practices can significantly enhance one's quality of life. Additionally, access to healthcare and mental health support is crucial for addressing both acute and chronic conditions. Prioritizing self-care and wellness not only improves individual health but also contributes to a more resilient and productive society.",
      image: images.robot,
    },
    {
      title: "Event in August",
      description:
        "Nature's beauty is both awe-inspiring and humbling. Majestic mountains, lush forests, and serene lakes offer a sanctuary from the hustle and bustle of modern life. The intricate ecosystems within these environments highlight the delicate balance of life. Protecting these natural wonders is essential for preserving biodiversity and ensuring that future generations can experience their splendor. By fostering a deeper connection with nature, we can inspire more sustainable living practices and a greater appreciation for our planet",
      image: images.robot,
    },
    {
      title: "Event in September",
      description:
        "Education is the cornerstone of personal and societal growth. It equips individuals with the knowledge and skills needed to navigate the complexities of life and fosters critical thinking. As the world becomes increasingly interconnected, a well-rounded education that includes cultural awareness and adaptability is more important than ever. Investing in education not only empowers individuals but also drives economic development and social progress. Continuous learning and innovation in educational methods are key to addressing the challenges of the future.",
      image: images.hacker,
    },
    {
      title: "Event in October",
      description:
        "Health and wellness are fundamental to a fulfilling life. Achieving a balance between physical fitness, mental health, and emotional well-being requires a holistic approach. Regular exercise, a balanced diet, and mindfulness practices can significantly enhance one's quality of life. Additionally, access to healthcare and mental health support is crucial for addressing both acute and chronic conditions. Prioritizing self-care and wellness not only improves individual health but also contributes to a more resilient and productive society.",
      image: images.hacker,
    },
    {
      title: "Event in November",
      description:
        "Nature's beauty is both awe-inspiring and humbling. Majestic mountains, lush forests, and serene lakes offer a sanctuary from the hustle and bustle of modern life. The intricate ecosystems within these environments highlight the delicate balance of life. Protecting these natural wonders is essential for preserving biodiversity and ensuring that future generations can experience their splendor. By fostering a deeper connection with nature, we can inspire more sustainable living practices and a greater appreciation for our planet",
      image: images.Logo_color,
    },
    {
      title: "Event in December",
      description:
        "The rapid advancement of technology has revolutionized our daily lives. From smartphones that connect us to the world, to artificial intelligence that anticipates our needs, the digital age has brought about unprecedented convenience. However, with these advancements come new challenges, such as concerns about privacy and the digital divide. As we navigate this ever-evolving landscape, it's crucial to balance innovation with ethical considerations. Ultimately, technology's impact on society will depend on how responsibly we harness its potential.",
      image: images.decemberEvent,
    },
  ];
  const [checkedIndex, setCheckedIndex] = useState(0);
  const handlePrev = () => {
    if (checkedIndex > 0) setCheckedIndex(checkedIndex - 1);
  };
  const handleNext = () => {
    if (checkedIndex < monthsArr.length - 1) setCheckedIndex(checkedIndex + 1);
  };
  return (
    <div className={style.outerDiv}>
      <div className={style.secondOuter}>
        <div className={style.calendar}>
          <div className={style.divider}>
            {monthsArr.map((item, index) => (
              <div className={style.circles} key={item}>
                <div className={style.circBox}>
                  <input
                    className={style.sliderInput}
                    type="radio"
                    name="radio"
                    checked={checkedIndex === index}
                    onChange={() => setCheckedIndex(index)}
                  />
                  <span
                    className={`${style.month} ${
                      checkedIndex === index ? style.visibleMonth : ""
                    }`}
                  >
                    {item}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className={style.small_calendar}>
          <button className={style.prev} onClick={handlePrev}>
            <span className={style.first}>❮</span>
            <span className={style.second}> ❮</span>
          </button>
          <div>{monthsArr[checkedIndex]}</div>
          <button className={style.next} onClick={handleNext}>
            <span className={style.first_n}>❯</span>
            <span className={style.second_n}>❯</span>
          </button>
        </div>
        <div className={style.uslider}>
          <button className={style.prev} onclick="plusSlides(-1)">
            <span className={style.first}>❮</span>
            <span className={style.second}> ❮</span>
          </button>
          <div className={style.slider}>
            <img
              src={eventsData[checkedIndex].image}
              alt=""
              className={style.eventImg}
            />
            <div className={style.details}>
              <div>{eventsData[checkedIndex].title}</div>
              <p>{eventsData[checkedIndex].description}</p>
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
    </div>
  );
};

export default PrevEvents;
