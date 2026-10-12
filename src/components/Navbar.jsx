import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import './Navbar.css';

export default function Navbar({ onDownloadClick }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`navbar-header ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        {/* Brand Logo */}
        <a href="#" className="navbar-brand">
          <div className="logo-icon-wrapper">
            <img src="/logo.svg" alt="Caliwo Logo" className="logo-img" />
          </div>
          <span className="brand-name">Caliwo</span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="desktop-nav">
          <a href="#features" className="nav-link">Features</a>
          <a href="#ai-coach" className="nav-link">AI Coach</a>
          <a href="#pricing" className="nav-link">Pricing</a>
          <a href="#blog" className="nav-link">Blog</a>
          <a href="#faq" className="nav-link">FAQ</a>
          <a href="#contact" className="nav-link">Contact</a>
        </nav>

        {/* Header Action Buttons */}
        <div className="header-actions">
          <div className="navbar-store-buttons">
            <button className="store-btn" onClick={onDownloadClick}>
              <svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.32c.62-.75 1.04-1.8 0.92-2.85-.9.04-2 .6-2.64 1.34-.58.67-1.09 1.75-.95 2.78 1.01.08 2.05-.52 2.67-1.27z"/>
              </svg>
              <div className="store-btn-text">
                <span className="store-btn-subtitle">DOWNLOAD ON THE</span>
                <span className="store-btn-title">App Store</span>
              </div>
            </button>

            <button className="store-btn" onClick={onDownloadClick}>
              <svg width="32" height="32" viewBox="0 0 512 512">
                <path fill="#4285F4" d="M30 36.3C27.4 39 26 43 26 48.3v415.4c0 5.3 1.4 9.3 4 12l.6.6L263 244v-4L30.6 35.7l-.6.6z"/>
                <path fill="#34A853" d="M341.9 322.9l-78.9-78.9v-4l78.9-78.9.7.4 93.5 53.1c26.7 15.2 26.7 40.1 0 55.3l-93.5 53-.7.4z"/>
                <path fill="#EA4335" d="M342.6 322.5L263 243 30.6 475.4c8.8 9.3 23.3 10.4 39.4 1.3l272.6-154.2z"/>
                <path fill="#FBBC04" d="M342.6 163.5L70 9.3C53.9.2 39.4 1.3 30.6 10.6L263 243l79.6-79.5z"/>
              </svg>
              <div className="store-btn-text">
                <span className="store-btn-subtitle">GET IT ON</span>
                <span className="store-btn-title">Google Play</span>
              </div>
            </button>
          </div>

          <button 
            className="mobile-menu-btn" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Navigation */}
      {mobileMenuOpen && (
        <div className="mobile-nav-drawer">
          <a href="#features" onClick={() => setMobileMenuOpen(false)}>Features</a>
          <a href="#ai-coach" onClick={() => setMobileMenuOpen(false)}>AI Coach</a>
          <a href="#pricing" onClick={() => setMobileMenuOpen(false)}>Pricing</a>
          <a href="#blog" onClick={() => setMobileMenuOpen(false)}>Blog</a>
          <a href="#faq" onClick={() => setMobileMenuOpen(false)}>FAQ</a>
          <a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a>
          <div className="mobile-store-buttons">
            <button className="store-btn" onClick={() => { setMobileMenuOpen(false); if (onDownloadClick) onDownloadClick(); }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.32c.62-.75 1.04-1.8 0.92-2.85-.9.04-2 .6-2.64 1.34-.58.67-1.09 1.75-.95 2.78 1.01.08 2.05-.52 2.67-1.27z"/>
              </svg>
              <div className="store-btn-text">
                <span className="store-btn-subtitle">DOWNLOAD ON THE</span>
                <span className="store-btn-title">App Store</span>
              </div>
            </button>

            <button className="store-btn" onClick={() => { setMobileMenuOpen(false); if (onDownloadClick) onDownloadClick(); }}>
              <svg width="24" height="24" viewBox="0 0 512 512">
                <path fill="#4285F4" d="M30 36.3C27.4 39 26 43 26 48.3v415.4c0 5.3 1.4 9.3 4 12l.6.6L263 244v-4L30.6 35.7l-.6.6z"/>
                <path fill="#34A853" d="M341.9 322.9l-78.9-78.9v-4l78.9-78.9.7.4 93.5 53.1c26.7 15.2 26.7 40.1 0 55.3l-93.5 53-.7.4z"/>
                <path fill="#EA4335" d="M342.6 322.5L263 243 30.6 475.4c8.8 9.3 23.3 10.4 39.4 1.3l272.6-154.2z"/>
                <path fill="#FBBC04" d="M342.6 163.5L70 9.3C53.9.2 39.4 1.3 30.6 10.6L263 243l79.6-79.5z"/>
              </svg>
              <div className="store-btn-text">
                <span className="store-btn-subtitle">GET IT ON</span>
                <span className="store-btn-title">Google Play</span>
              </div>
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
