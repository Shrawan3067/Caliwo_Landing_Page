import React from 'react';
import './MarqueeTicker.css';

export default function MarqueeTicker() {
  const words = [
    'Powered', 'Personal', 'Private', 'Intelligent', 'Delightful', 'Adaptable', 
    'Accurate', 'Seamless', 'Proactive', 'Scientifically-Backed', 'Personalized'
  ];

  return (
    <div className="marquee-wrapper">
      <div className="marquee-track">
        {[...words, ...words, ...words, ...words].map((word, idx) => (
          <React.Fragment key={idx}>
            <span className="marquee-item">{word}</span>
            <span className="marquee-dot">•</span>
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}
