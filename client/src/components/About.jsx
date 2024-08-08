import React from "react";
import style from "../module/about.module.css";
import images from "../assets/images";
import { Helmet } from 'react-helmet-async';

const About = () => {

  const jsonLdData = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    "url": "https://neuralize.in/about",
    "name": "About",
    "description": "Learn more about Neuralize Club, our mission, and how we're dedicated to fostering knowledge in Python and AI/ML.",
    "potentialAction": [
            {
              "@type": "SearchAction",
              "target": {
                "@type": "EntryPoint",
                "urlTemplate": "https://neuralize.in/about/search?q={search_term_string}"
              },
              "query-input": "required name=search_term_string"
            }
          ]
  };


  return (
    <div className={style.about_body}>
       <Helmet>
        <title>About</title>
        <meta name="description" content="Learn more about Neuralize Club, our mission, and how we're dedicated to fostering knowledge in Python and AI/ML." data-rh="true"/>
        <meta name="keywords" content="about neuralize, what is neuralize, what is neuralize club, neuralize club in msu, neuralize info, what does neuralize does, neuralize msu, neuralize msu ai club"></meta>
        <meta property="og:title" content="About - Neuralize Club"/>
        <meta property="og:description" content="Learn more about Neuralize Club, our mission, and how we're dedicated to fostering knowledge in Python and AI/ML."></meta>
        <meta property="og:url" content="https://neuralize.in/about"/>
        <meta name="twitter:title" content="About"/>
        <meta name="twitter:description" content="Learn more about Neuralize Club, our mission, and how we're dedicated to fostering knowledge in Python and AI/ML." />
        <link rel="canonical" href="https://neuralize.in/about"></link>
        <script type="application/ld+json">
        {`
        {
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          "itemListElement": [
            {
              "@type": "ListItem",
              "position": 1,
              "name": "Neuralize Club",
              "item": "https://neuralize.in/"
            },
            {
              "@type": "ListItem",
              "position": 2,
              "name": "About",
              "item": "https://neuralize.in/about"
            }
          ]
        }
        `}
      </script>
        <script type="application/ld+json">
          {JSON.stringify(jsonLdData)}
        </script>
        <script type="application/ld+json">
        {`
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [{
              "@type": "Question",
              "name": "What is Neuralize Club?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Neuralize Club is a community based at Maharaja Sayajirao University that focuses on the intersection of technology, innovation, and creativity. The club provides resources, discussions, and events centered around topics like artificial intelligence, machine learning, and other emerging technologies. It aims to bring together like-minded individuals who are passionate about exploring and advancing in the tech world, fostering collaboration, learning, and networking opportunities among its members"
              }
            },{
              "@type": "Question",
              "name": "How to Join Neuralize Club?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Go to the official Neuralize Club website (Neuralize.in) to find more information about Club and upcoming Events."
              }
            },{
              "@type": "Question",
              "name": "What are the benefits of joining Neuralize Club?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Joining Neuralize Club offers numerous benefits including access to exclusive workshops, networking opportunities with industry professionals, hands-on projects, and a platform to collaborate with peers who share similar interests in technology and innovation."
              }
            },{
              "@type": "Question",
              "name": "Who can join Neuralize Club?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "Neuralize Club is open to all students of Maharaja Sayajirao University who have an interest in technology, artificial intelligence, and related fields. We welcome members from all academic backgrounds."
              }
            },{
              "@type": "Question",
              "name": "What kind of activities does Neuralize Club organize?",
              "acceptedAnswer": {
                "@type": "Answer",
                "text": "The club organizes a variety of activities including guest lectures, hackathons, coding workshops, AI and machine learning projects, and social events to foster community among members"
              }
            }]
          }
      `}
        </script>
      
        
      </Helmet>
      
        <div className="teamTitle">
          <span className="visibility">About Us</span>
        </div>
        <div className={style.divide}>
          <div className={style.about_block}>
            <div className={style.abt_container1}>
              <div className={style.tag1}>The Rise</div>
              <div className={style.abt11}><img src={images.rise} alt="rise" loading="lazy" title="rise" /></div>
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
              <div className={style.abt21}><img src={images.vision} alt="vision" loading="lazy" title="vision" /></div>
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
              <div className={style.abt31}><img src={images.reason} alt="reason" loading="lazy" title="thereason" /></div>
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
              <div className={style.abt41}><img src={images.future} alt="future" loading="lazy" title="future" /></div>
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
