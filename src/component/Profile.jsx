import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppContext } from '../context/AppContext';
import '../style/profile.css';

const Profile = ({ onClose }) => {
  const { logout } = useAppContext();
  const navigate = useNavigate();

  const handleDashboard = () => {
    onClose?.();
    navigate('/dashboard');
  };

  const handleLogout = () => {
    logout();
    onClose?.();
    navigate('/login');
  };

  return (
    <div className="profile-dropdown">
      <button type="button" className="profile-dropdown-item" onClick={handleDashboard}>
        Dashboard
      </button>
      <div className="profile-dropdown-divider"></div>
      <button type="button" className="profile-dropdown-item">Settings</button>
      <button type="button" className="profile-dropdown-item">Change Account</button>
      <div className="profile-dropdown-divider"></div>
      <button type="button" className="profile-dropdown-item" onClick={handleLogout}>
        Logout
      </button>
    </div>
  );
};

export default Profile;
