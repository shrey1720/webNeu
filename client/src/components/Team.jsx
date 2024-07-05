import React from "react";
import style from "../module/team.module.css";
import images from "../assets/images";
import { IoLogoLinkedin } from "react-icons/io";
import { FaSquareGithub } from "react-icons/fa6";
const teamMembers = [
  {
    name: "Shubh Doshi",
    role: "Web Developer",
    github: "images.Github",
    linkedin: "images.Linkedin",
    img: images.Logo_color,
  },
  {
    name: "Riddhi",
    role: "UI/UX Designer",
    github: "images.Github",
    linkedin: "images.Linkedin",
    img: images.Logo_color,
  },
  {
    name: "Priyal",
    role: "Backend Developer",
    github: "images.Github",
    linkedin: "images.Linkedin",
    img: images.Logo_color,
  },
  {
    name: "Megh",
    role: "Frontend Developer",
    github: "images.Github",
    linkedin: "images.Linkedin",
    img: images.Logo_color,
  },
  {
    name: "Mann",
    role: "Full Stack Developer",
    github: "images.Github",
    linkedin: "images.Linkedin",
    img: images.Logo_color,
  },
  {
    name: "Shubh Doshi",
    role: "Web Developer",
    github: "images.Github",
    linkedin: "images.Linkedin",
    img: images.Logo_color,
  },
  {
    name: "Riddhi",
    role: "UI/UX Designer",
    github: "images.Github",
    linkedin: "images.Linkedin",
    img: images.Logo_color,
  },
  {
    name: "Priyal",
    role: "Backend Developer",
    github: "images.Github",
    linkedin: "images.Linkedin",
    img: images.Logo_color,
  },
  {
    name: "Megh",
    role: "Frontend Developer",
    github: "images.Github",
    linkedin: "images.Linkedin",
    img: images.Logo_color,
  },
  {
    name: "Mann",
    role: "Full Stack Developer",
    github: "images.Github",
    linkedin: "images.Linkedin",
    img: images.Logo_color,
  },
];

const Team = () => {
  return (
    <div className={style.teamContainer}>
      <div className={style.teamTitle}>
        <span className={style.visibility}>OUR TEAM</span>
      </div>
      <div className={style.teamMembers}>
        {teamMembers.map((member, index) => (
          <div className={style.profileCard} key={index}>
            <div className={style.img}>
              <img src={member.img} alt={member.name} />
            </div>
            <div className={style.caption}>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
              <div className={style.socialLinks}>
                <a href={member.linkedin} target="_blank">
                  <IoLogoLinkedin size={35} />
                </a>
                <a href={member.github} target="_blank">
                  <FaSquareGithub size={35} />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Team;
