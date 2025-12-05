import React from "react";
import "./About.css";
import about_img from "../../assets/about.png";
import play_icon from "../../assets/play-icon.png";

const About = ({setPlayState}) => {
  return (
    <div className="about">
      <div className="about-left">
        <img src={about_img} alt="" className="about-img" />
        <img src={play_icon} alt="" className="play-icon" onClick={()=>{setPlayState(true)}} />
      </div>
      <div className="about-right">
        <h3>ABOUT UNIVERSITY</h3>
        <h2>Shaping Tomorrow's Leaders Today</h2>
        <p>
          Embark on a meaningful educational journey with our institution, where
          modern learning meets innovation. Our programs are tailored to empower
          students with the knowledge, skills, and confidence needed to thrive
          in today’s fast-changing world.
        </p>
        <p>
          Through hands-on learning, expert mentorship, and real-world exposure,
          we prepare aspiring professionals to create a positive impact in
          schools, communities, and beyond.
        </p>
        <p>
          Whether your goal is to become a teacher, mentor, counselor, or
          educational leader, our diverse pathways help you unlock your full
          potential and achieve your academic and career ambitions.
        </p>
      </div>
    </div>
  );
};

export default About;
