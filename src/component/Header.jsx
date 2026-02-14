import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "../context/AppContext";
import Profile from "./Profile";
import Image from "./Image";
import "../style/header.css";

const Header = () => {
  const navigate = useNavigate();
  const { isLoggedIn, user } = useAppContext();
  const [showProfile, setShowProfile] = useState(false);
  const profileRef = useRef(null);

  const defaultPicture =
    "https://cdn-icons-png.flaticon.com/512/149/149071.png";

  // Close profile dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setShowProfile(false);
      }
    };

    if (showProfile) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [showProfile]);

  return (
    <div className="header-actions">
      {isLoggedIn ? (
        <>
          <div className="logo"></div>
          <div className="header-profile-wrap" ref={profileRef}>
            <button
              type="button"
              className="header-avatar-button"
              onClick={() => setShowProfile(!showProfile)}
            >
              <Image
                src={user?.picture || user?.profile_picture || defaultPicture}
                alt="profile"
                className="header-avatar-image"
                fallbackSrc={defaultPicture}
              />
            </button>
            {showProfile && <Profile onClose={() => setShowProfile(false)} />}
          </div>
        </>
      ) : (
        <>
          <button className="header-btn" onClick={() => navigate("/login")}>
            LogIn
          </button>
          <button className="header-btn" onClick={() => navigate("/dashboard")}>
            Dashboard
          </button>
        </>
      )}
    </div>
  );
};

export default Header;
