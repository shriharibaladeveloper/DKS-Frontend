import React, { useEffect, useRef } from 'react';
import './Achivements.css';
import award from '../../assets/silambam.jpg';

const Achievements = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const elements = sectionRef.current?.querySelectorAll('.animate-in');
    elements?.forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.15}s`;
      el.classList.add('triggered');
    });
  }, []);

  return (
    <section className="achievements-container" ref={sectionRef}>

      {/* Background layers */}
      <div className="ach-bg-grid" />
      <div className="ach-glow-1" />
      <div className="ach-glow-2" />
      <div className="ach-glow-3" />

      {/* Floating particles */}
      <div className="ach-particles">
        {[...Array(18)].map((_, i) => (
          <span
            key={i}
            className="ach-particle"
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

      <div className="achievements-content">

        {/* Image Side (left — row-reverse) */}
        <div className="achievements-image animate-in slide-left">
          <div className="ach-img-ring">
            <div className="ach-ring-outer" />
            <div className="ach-ring-inner" />
            <div className="ach-img-circle">
              <img src={award} alt="Silambam Achievements" />
            </div>
            <div className="ach-img-glow" />
          </div>

          {/* Floating medal badges */}
          <div className="ach-badge ach-badge-1">🥇 50+ Golds</div>
          <div className="ach-badge ach-badge-2">🏆 National</div>
        </div>

        {/* Text Side */}
        <div className="achievements-text">

          <div className="ach-badge-pill animate-in">Our Achievements</div>

          <h1 className="animate-in">
            Our <span>Achievements</span>
          </h1>

          <div className="ach-divider animate-in" />

          <p className="animate-in">
            Over the years, <strong>DKS Sports Silambam Academy</strong> has made a
            remarkable mark in Silambam tournaments at district, state, and national
            levels. Our students have consistently showcased excellence, discipline,
            and the spirit of true sportsmanship.
          </p>

          <p className="animate-in">
            Through dedication, hard work, and expert coaching, our academy has
            produced numerous champions who continue to inspire upcoming learners.
          </p>

          <ul className="animate-in">
            <li><strong>50+ Gold Medals</strong> in District &amp; State Championships</li>
            <li><strong>National Level Participants</strong> recognized for excellence</li>
            <li><strong>Team Awards</strong> for best coordination &amp; discipline</li>
            <li><strong>Trainers Honored</strong> by Silambam Associations</li>
          </ul>

          <button className="achievements-btn animate-in">View Gallery</button>
        </div>

      </div>
    </section>
  );
};

export default Achievements;
