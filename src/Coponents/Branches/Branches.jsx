import React, { useEffect, useRef } from "react";
import "./Branches.css";
import svks from '../../assets/svks.jpg';
import vnr from '../../assets/vnr.jpg';

const Branches = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const els = sectionRef.current?.querySelectorAll('.animate-in');
    els?.forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.12}s`;
      el.classList.add('triggered');
    });
  }, []);

  const branches = [
    {
      name: "Sivakasi Branch",
      image: svks,
      master: "Master Prakash",
      address: "Near Bus Stand, Sivakasi, Tamil Nadu",
      icon: "⚔️",
    },
    {
      name: "Virudhunagar Branch",
      image: vnr,
      master: "Master Dinesh",
      address: "Main Road, Virudhunagar, Tamil Nadu",
      icon: "🏆",
    },
    {
      name: "Madurai Branch",
      image: null,
      master: "Master Karthik",
      address: "Anna Nagar, Madurai, Tamil Nadu",
      icon: "🥇",
    },
  ];

  return (
    <div className="branches-container" ref={sectionRef}>

      {/* Background layers */}
      <div className="br-bg-grid" />
      <div className="br-glow-1" />
      <div className="br-glow-2" />

      {/* Floating particles */}
      <div className="br-particles">
        {[...Array(18)].map((_, i) => (
          <span
            key={i}
            className="br-particle"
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

      {/* Header */}
      <div className="br-header">
        <div className="br-badge animate-in">Locations</div>
        <h2 className="branches-title animate-in">Our <span>Branches</span></h2>
        <div className="br-divider animate-in" />
        <p className="branches-intro animate-in">
          DKS Sports Silambam Academy has proudly expanded across Tamil Nadu,
          training hundreds of students in various branches under expert masters.
        </p>
      </div>

      {/* Cards grid */}
      <div className="branches-list">
        {branches.map((branch, index) => (
          <div
            key={index}
            className="branch-item animate-in"
            style={{ transitionDelay: `${0.4 + index * 0.15}s` }}
          >
            {/* Image */}
            <div className="branch-image">
              {branch.image ? (
                <img src={branch.image} alt={branch.name} />
              ) : (
                <div className="branch-img-placeholder">
                  <span>{branch.icon}</span>
                </div>
              )}
              <div className="branch-img-overlay" />

              {/* Top-left badge */}
              <div className="branch-img-label">
                {branch.icon}&nbsp; {branch.name}
              </div>

              {/* Large ghost number */}
              <div className="branch-number">
                {String(index + 1).padStart(2, '0')}
              </div>
            </div>

            {/* Details */}
            <div className="branch-details">
              <h3>{branch.name}</h3>
              <div className="branch-sep" />
              <div className="branch-meta">
                <span className="branch-meta-item">
                  <span className="branch-meta-icon">👤</span>
                  <strong>{branch.master}</strong>
                </span>
                <span className="branch-meta-item">
                  <span className="branch-meta-icon">📍</span>
                  {branch.address}
                </span>
              </div>
              <button className="branch-btn">View Details →</button>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
};

export default Branches;
