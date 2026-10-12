import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import './FAQ.css';

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(0);

  const faqs = [
    {
      q: "How does Caliwo's AI recognize my food?",
      a: "Caliwo uses state-of-the-art computer vision models trained on millions of meal images to identify food items, estimate portion sizes, and calculate detailed macro and micronutrient profiles in seconds."
    },
    {
      q: "Is my personal health data private and secure?",
      a: "Yes. Your privacy is our top priority. We use bank-grade end-to-end encryption for all data in transit and at rest. We are fully GDPR and CCPA compliant and never sell your personal data."
    },
    {
      q: "Do I need internet to log meals?",
      a: "Caliwo features full offline support. You can snap photos and log meals while offline, and everything will automatically sync when you reconnect."
    },
    {
      q: "What makes Caliwo different from a calorie counter?",
      a: "Unlike rigid calorie counters, Caliwo is an adaptive AI health coach. It doesn't just count numbers — it provides proactive weekly insights, smart pantry recipes, habit coaching, and personalized meal plans."
    },
    {
      q: "Which devices are supported?",
      a: "Caliwo is available on iOS (iPhone & iPad) and Android devices, with smart companion support for Apple Health, Google Health Connect, and Apple Watch."
    },
    {
      q: "Can I cancel my subscription anytime?",
      a: "Yes! There are no long-term contracts. You can easily manage or cancel your subscription anytime directly from your App Store or Google Play account settings."
    },
    {
      q: "Does Caliwo work for special diets?",
      a: "Absolutely. Caliwo supports Keto, Vegan, Vegetarian, Paleo, Low-Carb, Intermittent Fasting, Gluten-Free, Diabetic, and custom macro targets."
    }
  ];

  return (
    <section id="faq" className="section-padding faq-section">
      <div className="container">
        {/* Header */}
        <div className="section-header text-center">
          <span className="badge-tag">FAQ</span>
          <h2 className="section-title">Questions, answered</h2>
          <p className="section-subtitle">
            Got questions about Caliwo? Find answers to everything you need to know below.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="faq-accordion">
          {faqs.map((faq, idx) => (
            <div 
              key={idx}
              className={`faq-item ${openIdx === idx ? 'open' : ''}`}
              onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
            >
              <div className="faq-question-row">
                <h3 className="faq-question-text">{faq.q}</h3>
                <ChevronDown className="faq-arrow-icon" size={20} />
              </div>

              {openIdx === idx && (
                <div className="faq-answer-content">
                  <p>{faq.a}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
