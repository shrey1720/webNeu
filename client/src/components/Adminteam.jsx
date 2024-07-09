import React, { useState } from "react";
import style from "../module/eventpanel.module.css";
import images from "../assets/images";
import { IoMdAddCircle } from "react-icons/io";
import { MdDeleteOutline } from "react-icons/md";
import Button from "./Button";

const Adminteam = () => {
  const [teamMembers, setTeamMembers] = useState([
    {
      name: "Ai Ml",
      role: "22/02/2021",
      github: images.Github,
      linkedin: images.Linkedin,
      img: images.Logo_color,
    },
    {
      name: "Leetcode",
      role: "12/02/2021",
      github: images.Github,
      linkedin: images.Linkedin,
      img: images.Logo_color,
    },
    {
      name: "Machine Learning",
      role: "31/01/2021",
      github: images.Github,
      linkedin: images.Linkedin,
      img: images.Logo_color,
    },
    {
      name: "Data Science",
      role: "17/06/2021",
      github: images.Github,
      linkedin: images.Linkedin,
      img: images.Logo_color,
    },
    {
      name: "Web Development",
      role: "22/02/2021",
      github: images.Github,
      linkedin: images.Linkedin,
      img: images.Logo_color,
    },
  ]);
  const [isAddingNewMember, setIsAddingNewMember] = useState(false);

  const handleBlankCardClick = () => {
    setIsAddingNewMember((isAddingNewMember) => !isAddingNewMember);
  };

  const handleAddNewMember = (event) => {
    event.preventDefault();
    const { name, role, img } = event.target.elements;
    const newMember = {
      name: name.value,
      role: role.value,
      img: img.value,
    };
    setTeamMembers([...teamMembers, newMember]);
    setIsAddingNewMember(false);
  };

  return (
    <div className={style.team_container}>
      {isAddingNewMember && (
        <form className={style.formModal} onSubmit={handleAddNewMember}>
          <input name="name" placeholder="Name" required />
          <input name="role" placeholder="Role" required />
          <input type="file" name="img" accept="image/*" required />
          <div type="submit">
            <Button>Save</Button>
          </div>
        </form>
      )}
      <div className={style.team_members}>
        <div
          className={style.profile_card1}
          key="blank"
          onClick={handleBlankCardClick}
        >
          <h3 className={style.addNew}>
            <IoMdAddCircle />
          </h3>
        </div>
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
                  href={member.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <MdDeleteOutline color="white" />
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Adminteam;
