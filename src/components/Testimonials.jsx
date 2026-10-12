import React from 'react';
import { Star, Quote } from 'lucide-react';
import './Testimonials.css';

export default function Testimonials() {
  const reviews = [
    {
      id: 1,
      quote: "Caliwo completely changed how I eat. Snapping a photo is so much easier than logging everything by hand.",
      name: "Sofia Martinez",
      location: "Spain",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
      stars: 5
    },
    {
      id: 2,
      quote: "Family Mode is a lifesaver. Managing meals for my kids and me in one app is brilliant.",
      name: "Emma Watson",
      location: "United Kingdom",
      avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80",
      stars: 5
    },
    {
      id: 3,
      quote: "The recipe generator uses what's in my pantry. Zero waste and always delicious.",
      name: "Kenji Sato",
      location: "Japan",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
      stars: 5
    },
    {
      id: 4,
      quote: "The AI coach feels like a real nutritionist. It caught patterns in my energy dips I never noticed.",
      name: "James Carter",
      location: "United States",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80",
      stars: 5
    },
    {
      id: 5,
      quote: "I've tried every tracker out there. Nothing comes close to how fast and smart Caliwo is.",
      name: "Liam O'Brien",
      location: "Ireland",
      avatar: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=150&q=80",
      stars: 5
    },
    {
      id: 6,
      quote: "Voice logging while cooking is genius. Caliwo keeps up with my busy schedule effortlessly.",
      name: "Priya Sharma",
      location: "India",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
      stars: 5
    }
  ];

  return (
    <section className="section-padding testimonials-section">
      <div className="container">
        <div className="section-header text-center">
          <span className="badge-tag">LOVED WORLDWIDE</span>
          <h2 className="section-title">Real stories, real progress</h2>
          <p className="section-subtitle">
            Hear from everyday members building lasting healthy habits with Caliwo AI.
          </p>
        </div>

        <div className="testimonials-grid">
          {reviews.map((rev) => (
            <div key={rev.id} className="testimonial-card">
              <div className="quote-icon">
                <Quote size={28} />
              </div>
              <p className="testimonial-text">"{rev.quote}"</p>
              
              <div className="testimonial-footer">
                <div className="user-profile">
                  <img src={rev.avatar} alt={rev.name} className="user-avatar" />
                  <div className="user-info">
                    <span className="user-name">{rev.name}</span>
                    <span className="user-location">{rev.location}</span>
                  </div>
                </div>

                <div className="stars-wrapper">
                  {[...Array(rev.stars)].map((_, i) => (
                    <Star key={i} size={14} fill="#f59e0b" stroke="#f59e0b" />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
