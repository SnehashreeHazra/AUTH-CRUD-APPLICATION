import React, { useContext } from "react";
import "./Header.css";
import headerImg from "../../assets/header_img.png";
import handWave from "../../assets/hand_wave.png";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../../context/AppContext";

// Utility to capitalize first letter
const formatName = (name) => {
  if (!name || !name.trim()) return "Developer!";
  return name.charAt(0).toUpperCase() + name.slice(1);
};

const Header = () => {
  const navigate = useNavigate();
  const { userData } = useContext(AppContext);

  const displayName = userData ? formatName(userData.name) : "Developer!";

  return (
    <div className="header">
      <img
        className="header_img"
        src={headerImg}
        alt="Hero header illustration"
      />
      <h1 className="header_text">
        Hey {displayName} <img src={handWave} alt="Waving hand emoji" />
      </h1>
      <h2 style={{ marginTop: "10px" }}>Welcome to our app</h2>
      <button
        onClick={() => navigate(userData ? "/" : "/login")}
        className="get_started"
      >
        {userData ? "Go to Dashboard" : "Get Started"}
      </button>
    </div>
  );
};

export default Header;
