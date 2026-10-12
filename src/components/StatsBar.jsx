import React from 'react';
import './StatsBar.css';

export default function StatsBar() {
  const stats = [
    { value: '1M+', label: 'Active users' },
    { value: '50+', label: 'Countries' },
    { value: '25M+', label: 'Meals analyzed' },
    { value: '8.5M+', label: 'AI conversations' }
  ];

  return (
    <section className="stats-section">
      <div className="container">
        <p className="stats-header-tag">TRUSTED BY HEALTH-CONSCIOUS PEOPLE WORLDWIDE</p>
        <div className="stats-grid">
          {stats.map((stat, idx) => (
            <div key={idx} className="stat-card">
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
