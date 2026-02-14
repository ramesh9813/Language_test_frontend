import React from 'react';
import { Link, Outlet } from 'react-router-dom';
import { IoHomeOutline } from 'react-icons/io5';
import Left from './component/Left';
import Header from './component/Header';
import './style/apps.css';

const Apps = () => {
  return (
    <div className="app-shell">
      <header className="app-header">
        <Link to="/" className="app-home-link" aria-label="Go to Home">
          <IoHomeOutline className="app-home-icon" />
        </Link>
        <Header />
      </header>
      <div className="app-content">
        <div className="app-sidebar">
          <h5 className="app-section-title">Date</h5>
          <Left />
        </div>

        <div className="app-main-content">
          <Outlet />
        </div>
      </div>
      <footer className="app-footer">
        <span>Language Mastery Platform</span>
      </footer>
    </div>
  );
};

export default Apps;
