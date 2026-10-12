import React, { useState, useEffect } from 'react';
import { X, Clock, Volume2, Calendar, Share2, Sparkles, Download, ArrowLeft, Check } from 'lucide-react';
import './BlogModal.css';

export default function BlogModal({ post, isOpen, onClose, onDownloadClick }) {
  const [copied, setCopied] = useState(false);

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

  if (!isOpen || !post) return null;

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({ title: post.title, text: post.excerpt, url: window.location.href }).catch(() => {});
    } else if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(window.location.href).catch(() => {});
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <div className="blog-modal-backdrop" onClick={onClose}>
      <div className="blog-modal-container" onClick={(e) => e.stopPropagation()}>
        {/* Modal Navigation Bar */}
        <div className="blog-modal-nav">
          <button className="blog-modal-back-btn" onClick={onClose}>
            <ArrowLeft size={18} />
            <span>Back to Insights</span>
          </button>

          <div className="blog-modal-nav-actions">
            {copied && (
              <div className="share-copied-toast">
                <Check size={14} />
                <span>Link copied!</span>
              </div>
            )}
            <button 
              className="blog-action-icon-btn" 
              title="Share Article"
              onClick={handleShare}
            >
              <Share2 size={18} />
            </button>
            <button className="blog-modal-close-btn" onClick={onClose} aria-label="Close Article Modal">
              <X size={20} />
            </button>
          </div>
        </div>

        {/* Scrollable Article Body */}
        <div className="blog-modal-scrollable">
          <article className="blog-article-content">
            {/* Header Metadata */}
            <div className="article-meta-header">
              <span className="article-category-badge">{post.tag}</span>
              <div className="article-meta-info">
                <span><Calendar size={14} /> {post.date}</span>
                <span>•</span>
                <span><Clock size={14} /> {post.readTime}</span>
                <span>•</span>
                <span><Volume2 size={14} /> {post.audioTime}</span>
              </div>
            </div>

            {/* Article Title & Excerpt */}
            <h1 className="article-main-title">{post.title}</h1>
            <p className="article-lead-excerpt">{post.excerpt}</p>

            {/* Author Profile Card */}
            <div className="article-author-card">
              <img src={post.author.avatar} alt={post.author.name} className="author-avatar-img" />
              <div className="author-details">
                <span className="author-name-lbl">{post.author.name}</span>
                <span className="author-role-lbl">{post.author.role}</span>
              </div>
            </div>

            {/* Key Takeaways Highlight Box */}
            {post.keyTakeaways && post.keyTakeaways.length > 0 && (
              <div className="article-takeaways-box">
                <div className="takeaways-header">
                  <Sparkles size={20} className="takeaways-icon" />
                  <h4>Key Takeaways</h4>
                </div>
                <ul className="takeaways-list">
                  {post.keyTakeaways.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            )}

            {/* Main HTML Content */}
            <div 
              className="article-body-text"
              dangerouslySetInnerHTML={{ __html: post.content }} 
            />

            {/* In-Article App Download CTA */}
            <div className="article-inline-cta">
              <div className="cta-content-box">
                <h3>Ready to personalize your nutrition journey?</h3>
                <p>Caliwo AI analyzes your meals, tracks macros, and gives you instant health coaching right from your pocket.</p>
                <button className="btn btn-accent article-download-btn" onClick={onDownloadClick}>
                  <Download size={18} />
                  <span>Download Caliwo Free</span>
                </button>
              </div>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
