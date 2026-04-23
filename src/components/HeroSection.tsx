import React, { useState, useEffect } from 'react';
import '../styles/HeroSection.css';

interface HeroSectionProps {
  name: string;
  role: string;
  introduction: string;
  profileImage: string;
  resumeUrl: string;
  enableTypingAnimation?: boolean;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  name,
  role,
  introduction,
  profileImage,
  resumeUrl,
  enableTypingAnimation = false,
}) => {
  const [displayedRole, setDisplayedRole] = useState('');
  const [isTypingComplete, setIsTypingComplete] = useState(false);

  useEffect(() => {
    if (!enableTypingAnimation) {
      setDisplayedRole(role);
      setIsTypingComplete(true);
      return;
    }

    let currentIndex = 0;
    setDisplayedRole('');
    setIsTypingComplete(false);

    const typingInterval = setInterval(() => {
      if (currentIndex < role.length) {
        setDisplayedRole(role.substring(0, currentIndex + 1));
        currentIndex++;
      } else {
        setIsTypingComplete(true);
        clearInterval(typingInterval);
      }
    }, 100);

    return () => clearInterval(typingInterval);
  }, [role, enableTypingAnimation]);
  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = resumeUrl;
    link.download = 'resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleContactClick = () => {
    const contactSection = document.getElementById('contact');
    if (!contactSection) return;

    const startPosition = window.pageYOffset;
    const targetPosition = contactSection.offsetTop - 80;
    const distance = targetPosition - startPosition;
    const duration = 800;
    let startTime: number | null = null;

    const easeInOutCubic = (t: number): number => {
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    };

    const animation = (currentTime: number) => {
      if (startTime === null) startTime = currentTime;
      const timeElapsed = currentTime - startTime;
      const progress = Math.min(timeElapsed / duration, 1);
      const ease = easeInOutCubic(progress);

      window.scrollTo(0, startPosition + distance * ease);

      if (timeElapsed < duration) {
        requestAnimationFrame(animation);
      }
    };

    requestAnimationFrame(animation);
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-container">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-name">{name}</h1>
            <p className={`hero-role ${enableTypingAnimation ? 'typing-animation' : ''}`}>
              {displayedRole}
              {enableTypingAnimation && !isTypingComplete && <span className="typing-cursor">|</span>}
            </p>
            <p className="hero-introduction">{introduction}</p>
            <div className="hero-buttons">
              <button
                className="btn btn-primary"
                onClick={handleDownloadResume}
                aria-label="Download Resume"
              >
                Download Resume
              </button>
              <button
                className="btn btn-secondary"
                onClick={handleContactClick}
                aria-label="Contact Me"
              >
                Contact Me
              </button>
            </div>
          </div>
          <div className="hero-image-container">
            <div className="hero-image-wrapper">
              <img
                src={profileImage}
                alt={`${name} - Profile`}
                className="hero-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
