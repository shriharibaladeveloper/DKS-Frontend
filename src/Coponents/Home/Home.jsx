import React, { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import logo from '../../assets/logo.jpg';
import './Home.css';

const Home = () => {
  const navigate = useNavigate();
  const heroRef = useRef(null);

  const handleJoinClick = () => {
    navigate('/contact');
  };

  useEffect(() => {
    const elements = heroRef.current?.querySelectorAll('.animate-in');
    elements?.forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.15}s`;
      el.classList.add('triggered');
    });
  }, []);

  return (
    <section className="home-hero" ref={heroRef}>

      {/* Background layers */}
      <div className="bg-layer bg-grid" />
      <div className="bg-glow-1" />
      <div className="bg-glow-2" />

      {/* Floating particles */}
      <div className="particles">
        {[...Array(18)].map((_, i) => (
          <span
            key={i}
            className="particle"
            style={{
              width:             `${2 + (i % 4)}px`,
              height:            `${2 + (i % 4)}px`,
              left:              `${(i * 5.5) % 100}%`,
              bottom:            `-${(i * 7) % 30}px`,
              animationDuration: `${6 + (i % 8)}s`,
              animationDelay:    `${(i * 0.6) % 6}s`,
            }}
          />
        ))}
      </div>

      <div className="hero-inner">

        {/* Text side */}
        <div className="hero-text">
          <div className="badge animate-in">
            Est. Since 2010 · Avadi, Tamil Nadu
          </div>

          <h1 className="hero-title animate-in">
            DKS Sports
            <span className="accent">Silambam Academy</span>
          </h1>

          <div className="divider animate-in" />

          <p className="hero-desc animate-in">
            Empowering youth through the ancient Tamil martial art —{' '}
            <strong>Silambam</strong>. Forge strength, sharpen focus, and master
            discipline under world-class coaching.
          </p>

          <div className="hero-actions animate-in">
            <button className="btn-primary" onClick={handleJoinClick}>
              Join Now
            </button>
            <button className="btn-secondary" onClick={() => navigate('/about')}>
              Learn More
            </button>
          </div>

          <div className="stats-row animate-in">
            <div className="stat-item">
              <span className="stat-number">500+</span>
              <span className="stat-label">Students</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-number">15+</span>
              <span className="stat-label">Years</span>
            </div>
            <div className="stat-divider" />
            <div className="stat-item">
              <span className="stat-number">30+</span>
              <span className="stat-label">Championships</span>
            </div>
          </div>
        </div>

        {/* Image side */}
        <div className="hero-img-wrap animate-in slide-right">
          <div className="img-ring">
            <div className="ring-outer" />
            <div className="ring-inner" />
            <div className="img-hex">
              <img src={logo} alt="Silambam Training" />
            </div>
            <div className="img-glow" />
          </div>
          <div className="img-badge">
            🥇 National<br />Champions
          </div>
        </div>

      </div>
    </section>
  );
};

export default Home;
