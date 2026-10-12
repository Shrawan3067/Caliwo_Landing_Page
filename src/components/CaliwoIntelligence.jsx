import React from 'react';
import { Scan, Utensils, Activity, ChefHat, BarChart3, ShieldCheck, Sparkles } from 'lucide-react';
import './CaliwoIntelligence.css';

export default function CaliwoIntelligence() {
  const cards = [
    {
      icon: <Scan size={22} className="card-ai-icon text-cyan" />,
      title: 'Analyze meals',
      desc: 'Instant nutrition from a single photo.'
    },
    {
      icon: <Utensils size={22} className="card-ai-icon text-indigo" />,
      title: 'Improve nutrition',
      desc: 'Balanced guidance for your goals.'
    },
    {
      icon: <Activity size={22} className="card-ai-icon text-emerald" />,
      title: 'Plan meals',
      desc: 'Adaptive weekly plans, effortless.'
    },
    {
      icon: <ChefHat size={22} className="card-ai-icon text-amber" />,
      title: 'Suggest recipes',
      desc: 'Personalized to taste & pantry.'
    },
    {
      icon: <BarChart3 size={22} className="card-ai-icon text-purple" />,
      title: 'Track progress',
      desc: 'Clear trends across everything.'
    },
    {
      icon: <ShieldCheck size={22} className="card-ai-icon text-teal" />,
      title: 'Build habits',
      desc: 'Proactive nudges that stick.'
    }
  ];

  return (
    <section id="ai-coach" className="section-padding intelligence-section">
      <div className="container">
        <div className="dark-intelligence-banner">
          {/* Inner Header */}
          <div className="intelligence-header text-center">
            <div className="badge-tag badge-tag-dark">
              <Sparkles size={16} />
              <span>Caliwo Intelligence</span>
            </div>
            <h2 className="intelligence-title">
              AI that <span className="text-gradient-cyan">understands</span> your health
            </h2>
            <p className="intelligence-subtitle">
              More than a tracker — a coach that learns your patterns and guides every decision with proactive, weekly insights tailored just for you.
            </p>
          </div>

          {/* 6 Dark Cards Grid */}
          <div className="intelligence-grid">
            {cards.map((item, idx) => (
              <div key={idx} className="intelligence-card">
                <div className="intelligence-icon-box">
                  {item.icon}
                </div>
                <h3 className="intelligence-card-title">{item.title}</h3>
                <p className="intelligence-card-desc">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
