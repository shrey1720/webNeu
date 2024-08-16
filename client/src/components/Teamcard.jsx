import React from 'react'
import { FaSquareGithub } from 'react-icons/fa6';
import { IoLogoLinkedin } from 'react-icons/io';
import { SiGmail } from 'react-icons/si';
import style from "../module/team.module.css";
import CompressedImg from './CompressedImg';

const TeamCard = ({members}) => {
  return( members.map((member, index) => (
    <div className={style.profileCard} key={index}>
      <div className={style.img}>
      <CompressedImg member={member}/>
        {/* <img
          src={member.profile_photo}
          alt={member.name}
          loading="lazy"
          draggable="false"
          title={member.name}
        /> */}
      </div>
      <div className={style.caption}>
        <h3>{member.fullname}</h3>
        <p>{member.position}</p>
        <div className={style.socialLinks}>
          <a target="_blank" href={`mailto:${member.email}`}>
            <SiGmail size={32} />
          </a>
          <a
            href={member.linkedinLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            <IoLogoLinkedin size={35} />
          </a>
          <a href={member.githubLink} target="_blank" rel="noopener noreferrer">
            <FaSquareGithub size={35} />
          </a>
        </div>
      </div>
    </div>
  )))
};

export default TeamCard