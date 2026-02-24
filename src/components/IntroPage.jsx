import React from 'react';
import { useNavigate } from 'react-router-dom';
import profileImage from '../../nata/26.jpeg';
import './IntroPage.css';

const IntroPage = () => {
  const navigate = useNavigate();

  const handleClick = () => {
    navigate('/menu');
  };

  return (
    <div className="intro-page">
      {/* Floating hearts background */}
      <div className="hearts-container">
        {[...Array(15)].map((_, i) => (
          <div key={i} className="heart" style={{ left: `${Math.random() * 100}%`, animationDelay: `${Math.random() * 5}s`, animationDuration: `${5 + Math.random() * 5}s` }}>
            ❤️
          </div>
        ))}
      </div>

      {/* Profile Card */}
      <div className="card-container">
        <div className="profile-card">
          <div className="card-image">
            <img src={profileImage} alt="Profile" />
          </div>
          <div className="card-content">
            <h2 className="card-title">My Beautiful Girlfriend</h2>
            <p className="card-description">
              The most amazing person in my life ❤️
            </p>
          </div>
        </div>

        {/* Click Me Button */}
        <button className="click-me-button" onClick={handleClick}>
          Click Me! 💕
        </button>
      </div>
    </div>
  );
};

export default IntroPage;
