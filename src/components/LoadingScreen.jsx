import React, { useEffect, useState } from 'react';
import './LoadingScreen.css';

const LoadingScreen = () => {
  const [dots, setDots] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setDots((prev) => (prev.length >= 3 ? '' : prev + '.'));
    }, 500);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="loading-screen-container">
      <div className="loading-content-box">
        <div className="premium-spinner">
          <div className="spinner-inner"></div>
          <div className="spinner-outer"></div>
        </div>
        <h1 className="loading-title">Loading{dots}</h1>
        <p className="loading-subtitle">Loading posts, please wait</p>
        <div className="progress-bar-container">
          <div className="progress-bar-fill"></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
