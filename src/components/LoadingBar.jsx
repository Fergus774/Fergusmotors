import React from 'react';
import './LoadingBar.css';

const LoadingBar = ({ message = "Loading..." }) => {
  return (
    <div className="loading-bar-container">
      <div className="loading-bar">
        <div className="loading-bar-progress"></div>
      </div>
      <p className="loading-message">{message}</p>
    </div>
  );
};

export default LoadingBar;