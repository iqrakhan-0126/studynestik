import React from "react";
import "./Campus.css";
import gallery1 from "../../assets/gallary-1.png";
import gallery2 from "../../assets/gallary-2.png";
import gallery3 from "../../assets/gallary-3.png";
import gallery4 from "../../assets/gallary-4.png";
import next_icon from "../../assets/next-icon.png";
const Campus = () => {
  return (
    <div className="campus">
      <div className="gallery">
        <img src={gallery1} alt="" />
        <img src={gallery2} alt="" />
        <img src={gallery3} alt="" />
        <img src={gallery4} alt="" />
      </div>
      <button className="btn dark-btn">
        See more here <img className="color" src={next_icon} alt="" />
      </button>
    </div>
  );
};

export default Campus;
