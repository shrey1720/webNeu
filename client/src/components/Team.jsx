import React, { useState, useEffect } from "react";
import style from "../module/team.module.css";
import { useDispatch, useSelector } from "react-redux";
import axios from "axios";
import { setTeamMembers } from "../features/team/teamSlice";
import Loader from "./Loader";
import { Helmet } from 'react-helmet-async';
import TeamCard from "./Teamcard";
const envAccess = import.meta.env;

const Team = () => {
  const dispatch = useDispatch();
  const teamMembers = useSelector((state) => state.team.teamMembers) || [];
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeamMembers = async () => {
      setLoading(true);
      try {
        const res = await axios.get(
          `${envAccess.VITE_REACT_APP_BASE_URL}teams/api/v1/getAllTeamMembers`
        );
        dispatch(setTeamMembers(res.data.data));
        setLoading(false);
      } catch (error) {
        console.error("Error fetching team members:", error);
        setLoading(false);
      }
    };

    fetchTeamMembers();
  }, [dispatch]);

  const teamHeads = teamMembers.filter(
    (member) => member.job_role === "teamHead"
  );
  const webTeam = teamMembers.filter((member) => member.job_role === "webTeam");
  const aiTeam = teamMembers.filter((member) => member.job_role === "aiTeam");

  return (
    <div className={style.teamContainer}>
      <Helmet>
        <title>My Dedicated Team</title>
        <meta
          name="description"
          content="Meet the dedicated team behind Neuralize Club, passionate about teaching and advancing Python and AI/ML."
        ></meta>
        <meta
          name="keywords"
          content="neuralize team,Neuralize club team, neuralize members, neuralize head, heads in neuralize, web team neuralize, neuralize web team, ai team neuralize, neuralize ai team, members in neuralize, total neuralize members, how many members in neuralize, contact neuralize members"
        ></meta>
        <meta property="og:title" content="Team - Neuralize Club"></meta>
        <meta
          property="og:description"
          content="Neuralize club is dedicated to empowering students with Python and AI/ML skills. We offer learning resources and innovative tools to master cutting-edge technologies."
        ></meta>
        <meta property="og:url" content="https://neuralize.in/team"></meta>
        <meta
          property="og:image"
          content="https://neuralize.in/static/media/neuralize-favicon-color-with-background.a9f32d78375e866696a8.png"
        ></meta>
        <link rel="canonical" href="https://neuralize.in/team"></link>
        <script type="application/ld+json">
          {`
          {
            "@context": "http://schema.org",
          "@type": "WebPage",
          "url": "https://neuralize.in/team",
          "name": "Team",
          "description": "Meet the team behind Neuralize."
          }
          `}
        </script>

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
              "name": "Team",
              "item": "https://neuralize.in/team"
            }
          ]
        }
        `}
        </script>
      </Helmet>
      <div className="teamTitle">
        <span className="visibility">OUR TEAM</span>
      </div>
      {loading ? (
        <Loader />
      ) : (
        <div className={style.outerteamMembers}>
          {teamHeads.length > 0 && (
            <>
              <h2>Team Head</h2>
              <div className={style.teamMembers}>
                <TeamCard members={teamHeads} />
              </div>
            </>
          )}
          {webTeam.length > 0 && (
            <>
              <h2>Web Team</h2>
              <div className={style.teamMembers}>
                <TeamCard members={webTeam} />
              </div>
            </>
          )}
          {aiTeam.length > 0 && (
            <>
              <h2>AI Team</h2>
              <div className={style.teamMembers}>
                <TeamCard members={aiTeam} />
              </div>
            </>
          )}
          {teamMembers.length === 0 && <p>No team members found</p>}
        </div>
      )}
    </div>
  );
};

export default Team;
