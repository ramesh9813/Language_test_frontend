// src/layouts/MainLayout.jsx
import React from "react";
import { Outlet, Link } from "react-router-dom"; // Import Outlet
import { IoHomeOutline } from "react-icons/io5";
import Header from "../component/Header";
import Left from "../component/Left";
import "../style/main-layout.css";

const MainLayout = () => {
  return (
    <div className="main-layout-shell">
      {/* Header - Always present */}
      <header className="main-layout-header">
        <Link to="/" className="home-icon-link" aria-label="Go to Home">
          <IoHomeOutline className="home-icon" />
        </Link>
        <Header />
      </header>

      {/* Main Content Area - Includes Left sidebar and dynamic content */}
      <div className="main-layout-body">
        {/* Left Column - Always present */}
        <div className="main-layout-sidebar">
          <h5 className="main-layout-title">Date</h5>
          <Left />
        </div>

        {/* Outlet Area - This is where child routes will be rendered */}
        <div className="main-layout-content">
          {/* The <Outlet> renders the component for the current route */}
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default MainLayout;
