import React, { useEffect, useRef } from 'react';
import './About.css';
import silambam from '../../assets/silambam.jpg';

const About = () => {
  const aboutRef = useRef(null);

  useEffect(() => {
    const elements = aboutRef.current?.querySelectorAll('.animate-in');
    elements?.forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.15}s`;
      el.classList.add('triggered');
    });
  }, []);

  return (
    <section className="about-container" ref={aboutRef}>

      {/* ── Background layers ── */}
      <div className="about-bg-grid" />
      <div className="about-glow-1" />
      <div className="about-glow-2" />
      <div className="about-glow-3" />

      {/* ── Floating particles ── */}
      <div className="about-particles">
        {[...Array(18)].map((_, i) => (
          <span
            key={i}
            className="about-particle"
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

      <div className="about-content">

        {/* ── Text Side ── */}
        <div className="about-text">

          <div className="about-badge animate-in">About Us</div>

          <h1 className="animate-in">
            About <span>DKS Sports Silambam Academy</span>
          </h1>

          <div className="about-divider animate-in" />

          <p className="animate-in">
            DKS Sports Silambam Academy is a premier training center dedicated to promoting the
            traditional Tamil martial art — <strong>Silambam</strong>. Established with a vision to
            preserve our heritage and empower individuals through discipline, agility, and focus,
            we train students of all ages and skill levels.
          </p>

          <p className="animate-in">
            Our academy emphasizes not only martial techniques but also mental strength,
            self-confidence, and physical fitness. Through expert coaching and structured programs,
            students learn to master Silambam with precision and pride.
          </p>

          <ul className="animate-in">
            <li>Experienced and certified trainers</li>
            <li>Structured training programs for all age groups</li>
            <li>Focus on discipline, strength, and agility</li>
            <li>Participation in district, state, and national competitions</li>
          </ul>

          <button className="about-btn animate-in">Learn More</button>
        </div>

        {/* ── Image Side ── */}
        <div className="about-image animate-in slide-right">
          <div className="about-img-ring">
            <div className="about-ring-outer" />
            <div className="about-ring-inner" />
            <div className="about-img-circle">
              <img src={silambam} alt="About Silambam" />
            </div>
            <div className="about-img-glow" />
          </div>
        </div>

      </div>
    </section>
  );
};

export default About;
