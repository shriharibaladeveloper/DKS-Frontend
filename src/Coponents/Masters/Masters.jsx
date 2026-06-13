import React, { useEffect, useRef } from 'react';
import './Masters.css';
import sil from '../../../src/assets/sil.jpg';

const Masters = () => {
  const sectionRef = useRef(null);

  useEffect(() => {
    const titleEls = sectionRef.current?.querySelectorAll('.animate-in');
    titleEls?.forEach((el, i) => {
      el.style.transitionDelay = `${i * 0.12}s`;
      el.classList.add('triggered');
    });
  }, []);

  const mastersList = [
    { name: 'Master D. Karthik',  branch: 'Sivakasi Branch',     image: sil },
    { name: 'Master S. Rajesh',   branch: 'Virudhunagar Branch', image: sil },
    { name: 'Master P. Arun',     branch: 'Madurai Branch',      image: sil },
    { name: 'Master D. Karthik',  branch: 'Sivakasi Branch',     image: sil },
    { name: 'Master S. Rajesh',   branch: 'Virudhunagar Branch', image: sil },
    { name: 'Master P. Arun',     branch: 'Madurai Branch',      image: sil },
    { name: 'Master D. Karthik',  branch: 'Sivakasi Branch',     image: sil },
    { name: 'Master S. Rajesh',   branch: 'Virudhunagar Branch', image: sil },
  ];

  return (
    <section className="masters-section" ref={sectionRef}>

      {/* Background layers */}
      <div className="masters-bg-grid" />
      <div className="masters-glow-1" />
      <div className="masters-glow-2" />

      {/* Floating particles */}
      <div className="masters-particles">
        {[...Array(18)].map((_, i) => (
          <span
            key={i}
            className="masters-particle"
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
      <div className="masters-header">
        <div className="masters-badge animate-in">Meet the Team</div>
        <h1 className="masters-title animate-in">
          Our <span>Masters</span>
        </h1>
        <div className="masters-divider animate-in" />
        <p className="masters-subtitle animate-in">
          Experienced and dedicated Silambam masters guiding students towards
          excellence, discipline, and strength.
        </p>
      </div>

      {/* Grid */}
      <div className="masters-grid">
        {mastersList.map((master, index) => (
          <div
            className="master-card animate-in"
            key={index}
            style={{ transitionDelay: `${0.4 + index * 0.1}s` }}
          >
            {/* Rotating ring around card image */}
            <div className="master-img-wrap">
              <div className="master-ring-outer" />
              <div className="master-img-inner">
                <img src={master.image} alt={master.name} />
              </div>
              <div className="master-img-glow" />
            </div>

            <h3>{master.name}</h3>
            <p>{master.branch}</p>
          </div>
        ))}
      </div>

    </section>
  );
};

export default Masters;
