import React from 'react';
import { Link } from 'react-router-dom';
import './WelcomePage.css';

const WelcomePage = () => {
  return (
    <div className="handshake-page">
      <video
        className="video-bg"
        autoPlay
        muted
        loop
        playsInline
      >
        <source src="/videos/handshake.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <div className="overlay1">
        <div className="content">
          <h1>Welcome!</h1>
          <p>You are now part of the stakeholder.</p>
          <Link to="/dashboard" className="continue-btn">
            Continue to Dashboard
          </Link>
        </div>
      </div>
    </div>
  );
};

export default WelcomePage;
