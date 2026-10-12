import React, { useState } from 'react';
import { ArrowUpRight, Search, Clock, BookOpen } from 'lucide-react';
import { blogCategories, blogPosts } from '../data/blogData';
import BlogModal from './BlogModal';
import './Blog.css';

export default function Blog({ onDownloadClick }) {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState(null);

  // Filter posts based on category and search query
  const filteredPosts = blogPosts.filter((post) => {
    const matchesCategory = activeCategory === 'All' || post.tag === activeCategory;
    const matchesSearch = 
      post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
      post.tag.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section className="section-padding blog-section" id="blog">
      <div className="container">
        {/* Section Header */}
        <div className="section-header text-center">
          <span className="badge-tag">FROM THE BLOG</span>
          <h2 className="section-title">Insights, science &amp; inspiration</h2>
          <p className="section-subtitle">
            Evidence-based nutritional science, AI breakthroughs, and practical habit building to supercharge your health.
          </p>
        </div>

        {/* Filter Controls & Search Input */}
        <div className="blog-controls-wrapper">
          <div className="blog-category-tabs">
            {blogCategories.map((category) => (
              <button
                key={category}
                className={`blog-cat-btn ${activeCategory === category ? 'active' : ''}`}
                onClick={() => setActiveCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="blog-search-box">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search articles, topics..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button className="search-clear-btn" onClick={() => setSearchQuery('')}>×</button>
            )}
          </div>
        </div>

        {/* Blog Cards Grid */}
        {filteredPosts.length > 0 ? (
          <div className="blog-grid">
            {filteredPosts.map((post) => (
              <div 
                key={post.id} 
                className="blog-card"
                onClick={() => setSelectedPost(post)}
              >
                <div className="blog-card-header">
                  <span className="blog-tag">{post.tag}</span>
                  <span className="blog-time"><Clock size={12} /> {post.readTime}</span>
                </div>

                <h3 className="blog-title">{post.title}</h3>
                <p className="blog-desc">{post.excerpt}</p>
                
                <div className="blog-footer">
                  <div className="blog-card-author">
                    <img src={post.author.avatar} alt={post.author.name} className="blog-author-thumb" />
                    <div className="blog-author-meta">
                      <span className="author-name">{post.author.name}</span>
                      <span className="post-date">{post.date}</span>
                    </div>
                  </div>

                  <button className="blog-read-link" aria-label={`Read ${post.title}`}>
                    <span>Read</span>
                    <ArrowUpRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="blog-empty-state">
            <BookOpen size={40} className="empty-icon" />
            <h3>No articles found</h3>
            <p>Try adjusting your search query or selecting a different category tab.</p>
            <button className="btn btn-outline" onClick={() => { setActiveCategory('All'); setSearchQuery(''); }}>
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Article Reader Modal */}
      <BlogModal
        post={selectedPost}
        isOpen={Boolean(selectedPost)}
        onClose={() => setSelectedPost(null)}
        onDownloadClick={() => {
          setSelectedPost(null);
          if (onDownloadClick) onDownloadClick();
        }}
      />
    </section>
  );
}
