import React from "react";
import style from "../module/team.module.css";
import images from "../assets/images";
const teamMembers = [
  {
    name: "Shubh Doshi",
    role: "Web Developer",
    github: images.Github,
    linkedin: images.Linkedin,
    img: images.Logo_color,
  },
  {
    name: "Riddhi",
    role: "UI/UX Designer",
    github: images.Github,
    linkedin: images.Linkedin,
    img: images.Logo_color,
  },
  {
    name: "Priyal",
    role: "Backend Developer",
    github: images.Github,
    linkedin: images.Linkedin,
    img: images.Logo_color,
  },
  {
    name: "Megh",
    role: "Frontend Developer",
    github: images.Github,
    linkedin: images.Linkedin,
    img: images.Logo_color,
  },
  {
    name: "Mann",
    role: "Full Stack Developer",
    github: images.Github,
    linkedin: images.Linkedin,
    img: images.Logo_color,
  },
];

const Team = () => {
  return (
    <div className={style.team_container}>
      <div className={style.team_title}>OUR TEAM</div>
      <div className={style.team_members}>
        {teamMembers.map((member, index) => (
          <div className={style.profile_card} key={index}>
            <div className={style.img}>
              <img src={member.img} alt={member.name} />
            </div>
            <div className={style.caption}>
              <h3>{member.name}</h3>
              <p>{member.role}</p>
              <div className={style.social_links}>
                <a
                  href={member.github}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={images.Github} alt="GitHub" className={style.logo} />
                </a>
                <a
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <img src={images.Linkedin} alt="LinkedIn" className={style.logo} />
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
