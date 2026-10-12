import React from 'react';
import { Check, X } from 'lucide-react';
import './ComparisonTable.css';

export default function ComparisonTable() {
  const comparisons = [
    {
      feature: 'AI-Powered',
      caliwo: 'Understands meals from a single photo',
      others: 'Manual search & guesswork'
    },
    {
      feature: 'Personalized',
      caliwo: 'Adapts to your goals daily',
      others: 'One-size-fits-all targets'
    },
    {
      feature: 'Speed',
      caliwo: 'Log a meal in ~3 seconds',
      others: 'Minutes of tedious entry'
    },
    {
      feature: 'Coaching',
      caliwo: 'Proactive weekly insights',
      others: 'Just raw numbers'
    },
    {
      feature: 'Ecosystem',
      caliwo: 'Food, hydration, habits & family',
      others: 'Calorie counting only'
    },
    {
      feature: 'Privacy',
      caliwo: 'Encrypted, never sold',
      others: 'Data monetization'
    }
  ];

  return (
    <section className="section-padding comparison-section">
      <div className="container">
        {/* Header */}
        <div className="section-header text-center">
          <span className="badge-tag">WHY CALIWO</span>
          <h2 className="section-title">Beyond calorie counting</h2>
          <p className="section-subtitle">
            See how Caliwo compares to traditional tracking apps.
          </p>
        </div>

        {/* Table Container */}
        <div className="comparison-table-wrapper">
          <table className="comparison-table">
            <thead>
              <tr>
                <th className="th-feature">Feature</th>
                <th className="th-caliwo">Caliwo</th>
                <th className="th-others">Others</th>
              </tr>
            </thead>
            <tbody>
              {comparisons.map((row, idx) => (
                <tr key={idx}>
                  <td className="td-feature">{row.feature}</td>
                  <td className="td-caliwo">
                    <div className="td-cell">
                      <div className="check-icon-bg">
                        <Check size={14} className="check-svg" />
                      </div>
                      <span>{row.caliwo}</span>
                    </div>
                  </td>
                  <td className="td-others">
                    <div className="td-cell">
                      <div className="cross-icon-bg">
                        <X size={14} className="cross-svg" />
                      </div>
                      <span>{row.others}</span>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
