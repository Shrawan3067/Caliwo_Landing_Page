import React, { useState, useEffect } from 'react';
import { X, Camera, Sparkles, Send, Download, RefreshCw } from 'lucide-react';
import './DemoModal.css';

const SAMPLE_MEALS = [
  {
    id: 'salmon',
    name: 'Mediterranean Salmon Bowl',
    image: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    ingredients: 'Grilled Salmon, Quinoa, Avocado, Cherry Tomatoes, Feta',
    cals: '520 kcal',
    protein: '38g',
    carbs: '42g',
    fats: '18g',
    fiber: '7g',
    coachTip: 'High in anti-inflammatory omega-3 fats and clean lean protein. Excellent for recovery!'
  },
  {
    id: 'toast',
    name: 'Avocado Toast & Poached Eggs',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?auto=format&fit=crop&w=600&q=80',
    ingredients: 'Sourdough, Ripe Hass Avocado, Pasture Eggs, Chili Flakes',
    cals: '420 kcal',
    protein: '24g',
    carbs: '32g',
    fats: '18g',
    fiber: '6g',
    coachTip: 'Balanced complex carbs with healthy monounsaturated fats. Keeps blood sugar steady until lunch.'
  },
  {
    id: 'acai',
    name: 'Wild Berry Protein Acai Bowl',
    image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=600&q=80',
    ingredients: 'Organic Acai, Blueberries, Whey Isolate, Chia Seeds, Granola',
    cals: '340 kcal',
    protein: '26g',
    carbs: '46g',
    fats: '7g',
    fiber: '9g',
    coachTip: 'Rich in antioxidants and high dietary fiber. Ideal pre-workout fuel!'
  }
];

const QUICK_PROMPTS = [
  "High-protein dinner under 500 kcal?",
  "How much water should I drink today?",
  "How to balance carbs after a workout?"
];

export default function DemoModal({ isOpen, onClose }) {
  const [activeTab, setActiveTab] = useState('scan');
  const [selectedMealIndex, setSelectedMealIndex] = useState(0);
  const [scanned, setScanned] = useState(false);
  const [scanning, setScanning] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { sender: 'ai', text: 'Hello! I am your Caliwo AI Nutrition Coach. What are your health and nutrition goals today?' }
  ]);
  const [userInput, setUserInput] = useState('');

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentMeal = SAMPLE_MEALS[selectedMealIndex];

  const handleScan = () => {
    setScanning(true);
    setTimeout(() => {
      setScanning(false);
      setScanned(true);
    }, 600);
  };

  const handleSendPrompt = (promptText) => {
    const text = promptText || userInput;
    if (!text.trim()) return;

    const newMsgs = [...chatMessages, { sender: 'user', text }];
    setChatMessages(newMsgs);
    if (!promptText) setUserInput('');

    setTimeout(() => {
      let reply = 'Great question! Based on your target of 2,000 kcal and 120g protein, I recommend adding healthy fats like avocado or almonds to balance your macros.';
      if (text.toLowerCase().includes('dinner') || text.toLowerCase().includes('500')) {
        reply = 'Try 200g grilled salmon with steamed asparagus and roasted sweet potato cubes (~460 kcal, 42g protein). It fits your calorie budget while keeping you satiated through the night.';
      } else if (text.toLowerCase().includes('water') || text.toLowerCase().includes('drink')) {
        reply = 'Based on your activity level and body weight, your daily hydration target is 2.8 liters. Try drinking 500ml upon waking and 250ml before each meal.';
      } else if (text.toLowerCase().includes('workout') || text.toLowerCase().includes('carb')) {
        reply = 'Post-workout is the best time for rapid-digesting complex carbs (sweet potato, rice, or a banana) alongside 25-30g protein to quickly replenish muscle glycogen.';
      }

      setChatMessages([
        ...newMsgs,
        { sender: 'ai', text: reply }
      ]);
    }, 800);
  };

  const handleSendChat = (e) => {
    e.preventDefault();
    handleSendPrompt();
  };

  return (
    <div className="demo-modal-overlay" onClick={onClose}>
      <div className="demo-modal-window" onClick={e => e.stopPropagation()}>
        <button className="demo-close-btn" onClick={onClose} aria-label="Close Demo">
          <X size={20} />
        </button>

        {/* Modal Header */}
        <div className="demo-modal-header text-center">
          <div className="badge-tag">
            <Sparkles size={16} />
            <span>Interactive Caliwo Playground</span>
          </div>
          <h3>Try Caliwo AI Live</h3>
          <p>Experience instant food recognition and personalized coaching in real-time.</p>

          <div className="demo-tabs">
            <button 
              className={`demo-tab-btn ${activeTab === 'scan' ? 'active' : ''}`}
              onClick={() => setActiveTab('scan')}
            >
              <Camera size={16} />
              <span>AI Food Scan</span>
            </button>
            <button 
              className={`demo-tab-btn ${activeTab === 'chat' ? 'active' : ''}`}
              onClick={() => setActiveTab('chat')}
            >
              <Sparkles size={16} />
              <span>AI Coach Chat</span>
            </button>
          </div>
        </div>

        {/* Modal Content */}
        <div className="demo-modal-body">
          {activeTab === 'scan' ? (
            <div className="demo-scan-view">
              {/* Meal Preset Switcher */}
              <div className="meal-preset-row">
                <span className="preset-label">Choose Sample:</span>
                <div className="preset-buttons">
                  {SAMPLE_MEALS.map((meal, idx) => (
                    <button
                      key={meal.id}
                      className={`preset-chip ${selectedMealIndex === idx ? 'active' : ''}`}
                      onClick={() => {
                        setSelectedMealIndex(idx);
                        setScanned(false);
                      }}
                    >
                      {meal.name.split(' ')[0]} {meal.name.split(' ')[1]}
                    </button>
                  ))}
                </div>
              </div>

              {!scanned ? (
                <div className="scan-prompt-box">
                  <div className="scan-sample-image">
                    <img src={currentMeal.image} alt={currentMeal.name} />
                    <div className="scan-overlay-prompt">
                      <span>{scanning ? 'Analyzing with Computer Vision AI...' : 'Tap button to simulate camera scan'}</span>
                    </div>
                  </div>
                  <button 
                    className="btn btn-accent scan-action-btn" 
                    onClick={handleScan}
                    disabled={scanning}
                  >
                    <Camera size={18} />
                    <span>{scanning ? 'Analyzing...' : `Scan ${currentMeal.name}`}</span>
                  </button>
                </div>
              ) : (
                <div className="scan-results-box animate-fadeIn">
                  <div className="result-header">
                    <img src={currentMeal.image} alt={currentMeal.name} className="result-thumb" />
                    <div>
                      <span className="match-pill">99.4% AI Match</span>
                      <h4>{currentMeal.name}</h4>
                      <p>{currentMeal.ingredients}</p>
                    </div>
                  </div>

                  <div className="result-grid">
                    <div className="res-stat-card">
                      <span className="res-lbl">Calories</span>
                      <span className="res-val green">{currentMeal.cals}</span>
                    </div>
                    <div className="res-stat-card">
                      <span className="res-lbl">Protein</span>
                      <span className="res-val blue">{currentMeal.protein}</span>
                    </div>
                    <div className="res-stat-card">
                      <span className="res-lbl">Carbs</span>
                      <span className="res-val purple">{currentMeal.carbs}</span>
                    </div>
                    <div className="res-stat-card">
                      <span className="res-lbl">Fats</span>
                      <span className="res-val amber">{currentMeal.fats}</span>
                    </div>
                  </div>

                  <div className="res-coach-tip">
                    <Sparkles size={16} className="tip-sparkle" />
                    <span><strong>Coach Tip:</strong> {currentMeal.coachTip}</span>
                  </div>

                  <button className="res-reset-btn" onClick={() => setScanned(false)}>
                    <RefreshCw size={14} />
                    <span>Scan Another Sample</span>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="demo-chat-view">
              {/* Quick Prompt Chips */}
              <div className="chat-prompt-chips">
                {QUICK_PROMPTS.map((prompt, i) => (
                  <button
                    key={i}
                    className="prompt-chip-btn"
                    onClick={() => handleSendPrompt(prompt)}
                  >
                    {prompt}
                  </button>
                ))}
              </div>

              <div className="chat-thread">
                {chatMessages.map((msg, i) => (
                  <div key={i} className={`chat-bubble-row ${msg.sender}`}>
                    <div className="bubble-content">{msg.text}</div>
                  </div>
                ))}
              </div>

              <form onSubmit={handleSendChat} className="chat-input-row">
                <input 
                  type="text" 
                  placeholder="Ask your AI coach anything..."
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                />
                <button type="submit" className="chat-send-btn" aria-label="Send Message">
                  <Send size={16} />
                </button>
              </form>
            </div>
          )}
        </div>

        {/* Modal Footer */}
        <div className="demo-modal-footer">
          <p>Get full access on your smartphone</p>
          <button className="btn btn-primary" onClick={onClose}>
            <Download size={16} />
            <span>Download Caliwo App</span>
          </button>
        </div>
      </div>
    </div>
  );
}
