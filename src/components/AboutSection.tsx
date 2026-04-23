import React from 'react';
import '../styles/AboutSection.css';

interface AboutSectionProps {
  about: string;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ about }) => {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <div className="about-content">
          <div className="about-header">
            <span className="about-label">Get to know me</span>
            <h2 className="about-title">About Me</h2>
          </div>
          <div className="about-text-wrapper">
            <p className="about-text">{about}</p>
            <div className="about-accent-line"></div>
          </div>
        </div>
      </div>
    </section>
  );
};
