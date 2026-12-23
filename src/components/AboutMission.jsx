import React from 'react';
import { Target, Globe, Heart } from 'lucide-react';
import './AboutMission.css';

export default function AboutMission() {
  const cards = [
    {
      icon: <Target size={22} className="mission-icon-emerald" />,
      title: 'Our mission',
      desc: 'Help millions build healthier lives through accessible, AI-powered nutrition coaching.'
    },
    {
      icon: <Globe size={22} className="mission-icon-teal" />,
      title: 'Global reach',
      desc: 'Serving a community across 50+ countries, in every kind of kitchen.'
    },
    {
      icon: <Heart size={22} className="mission-icon-rose" />,
      title: 'Human-first AI',
      desc: 'Technology that empowers people — never replaces the joy of food.'
    }
  ];

  return (
    <section id="about" className="section-padding about-section">
      <div className="container">
        <div className="section-header text-center">
          <span className="badge-tag">ABOUT CALIWO</span>
          <h2 className="section-title">On a mission to make healthy simple</h2>
          <p className="section-subtitle">
            We started Caliwo with a simple belief: everyone deserves a personal nutrition coach. By combining cutting-edge AI with thoughtful design, we are removing the friction from healthy living, one meal at a time.
          </p>
        </div>

          {/* Right 3 Cards */}
          <div className="about-cards-list">
            {cards.map((card, idx) => (
              <div key={idx} className="about-card-item">
                <div className="about-card-icon">{card.icon}</div>
                <div className="about-card-text">
                  <h3 className="about-card-title">{card.title}</h3>
                  <p className="about-card-desc">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
      </div>
    </section>
  );
}
