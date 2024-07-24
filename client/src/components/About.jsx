import React from "react";
import style from "../module/about.module.css";
import images from "../assets/images";

const About = () => {
  return (
    <div className={style.about_body}>
   
        <div className="teamTitle">
          <span className="visibility">About Us</span>
        </div>
        <div className={style.divide}>
          <div className={style.about_block}>
            <div className={style.abt_container1}>
              <div className={style.tag1}>The Rise</div>
              <div className={style.abt11}><img src={images.rise} alt="" /></div>
              <div className={style.abt1}>
                Neuralize began as informal study sessions among university
                students passionate about Python and AI/ML. This enthusiasm led
                to a structured club focused on making advanced tech knowledge
                accessible. Hosting workshops, seminars, and projects, Neuralize
                quickly attracted more participants, gaining visibility on
                campus. The club's hands-on learning approach and real-world
                applications drew support from faculty and industry
                professionals, leading to partnerships and sponsorships. These
                resources enabled members to engage in cutting-edge research,
                transforming Neuralize into a beacon for aspiring tech
                enthusiasts and future leaders.
              </div>
            </div>
            <div className={style.abt_container}>
              <div className={style.tag2}>The Vision</div>
              <div className={style.abt21}><img src={images.vision} alt="" /></div>
              <div className={style.abt2}>
                The ultimate vision of Neuralize is to create an ecosystem where
                students lead technological innovation. Aspiring to be a top hub
                for Python and AI/ML learning, we empower students to push
                boundaries. By fostering curiosity, collaboration, and
                continuous improvement, we aim for our members to drive
                groundbreaking tech discoveries. We bridge academic knowledge
                with industry demands, preparing students for successful tech
                careers. Our vision includes building a diverse, inclusive
                community that values all perspectives, encouraging creative
                problem-solving and entrepreneurship. Ultimately, Neuralize aims
                to inspire global tech leaders to solve real-world challenges
                and positively impact society.
              </div>
            </div>
            <div className={style.abt_container}>
              <div className={style.tag3}>The Reason</div>
              <div className={style.abt31}><img src={images.reason} alt="" /></div>
              <div className={style.abt3}>
                Neuralize was established to spark interest in AI/ML among
                university students and raise awareness of these fields. The
                founders saw that many students were unaware of the
                opportunities in AI/ML despite rapid technological advancements.
                Driven by passion, they created Neuralize to ignite curiosity
                and enthusiasm. The club aims to demystify AI/ML through
                accessible, hands-on learning that bridges theory and practice.
                By offering workshops, seminars, and collaborative projects,
                Neuralize provides a supportive environment for exploring
                cutting-edge technologies. The goal is to inspire tech
                enthusiasts equipped with the knowledge and skills to innovate
                and lead in AI/ML. Ultimately, Neuralize seeks to cultivate a
                vibrant community where students can discover their potential
                and contribute to the future of technology.
              </div>
            </div>
            <div className={style.abt_container}>
              <div className={style.tag4}>The Future</div>
              <div className={style.abt41}><img src={images.future} alt="" /></div>
              <div className={style.abt4}>
                The future of Neuralize envisions a hub for cutting-edge AI
                knowledge and innovation, covering areas like natural language
                processing, computer vision, large language models, and more. We
                plan to expand with specialized workshops and seminars, offering
                students the latest insights and practical skills. Neuralize
                will foster collaboration on interdisciplinary projects, pushing
                AI boundaries. We aim to partner with industry leaders and
                academic institutions for expert speakers and mentorship
                opportunities. Our goal is to create a comprehensive learning
                platform that educates and inspires students to lead in AI. As
                Neuralize grows, we foresee members making significant
                contributions to AI research, driving technological
                advancements, and shaping the industry's future. Together, we
                will build a vibrant community of future tech leaders equipped
                to tackle the world's most challenging problems with AI.
              </div>
            </div>
          </div>
        </div>

    </div>
  );
};

export default About;
