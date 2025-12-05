import React from "react";
import "./Hero.css";
import right_arrow from "../../assets/right-arrow.png";
const hero = () => {
  return (
    <div className="hero container">
      <div className="hero-text">
        <h1>Your Success Starts with the Right Support</h1>
        <p>
          We make learning easier, faster, and more effective through modern
          teaching methods and expert mentors.
        </p>
        <button className="btn">Explore more<img src={right_arrow} alt="" /></button>
      </div>
    </div>
  );
};

export default hero;
