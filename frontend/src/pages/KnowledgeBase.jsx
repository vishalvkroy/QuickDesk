import React, { useState } from 'react';
import { DashboardLayout } from '../components/Layout/DashboardLayout';
import { FiSearch, FiBook, FiFileText, FiHelpCircle, FiPlus } from 'react-icons/fi';

const KnowledgeBase = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { id: 'all', name: 'All Articles', count: 12 },
    { id: 'getting-started', name: 'Getting Started', count: 4 },
    { id: 'ai-training', name: 'AI Training', count: 3 },
    { id: 'integrations', name: 'Integrations', count: 3 },
    { id: 'troubleshooting', name: 'Troubleshooting', count: 2 }
  ];

  const articles = [
    {
      id: 1,
      title: 'Getting Started with QuickDesk AI',
      excerpt: 'Learn the basics of setting up your AI-powered customer support system.',
      category: 'getting-started',
      readTime: '5 min read',
      helpful: 24,
      lastUpdated: '2024-01-15'
    },
    {
      id: 2,
      title: 'Training Your AI Assistant',
      excerpt: 'Best practices for training your AI to understand your business and customers.',
      category: 'ai-training',
      readTime: '8 min read',
      helpful: 18,
      lastUpdated: '2024-01-12'
    },
    {
      id: 3,
      title: 'Integrating with Shopify',
      excerpt: 'Step-by-step guide to connect your Shopify store with QuickDesk AI.',
      category: 'integrations',
      readTime: '6 min read',
      helpful: 32,
      lastUpdated: '2024-01-10'
    },
    {
      id: 4,
      title: 'Common Setup Issues',
      excerpt: 'Solutions to the most frequently encountered setup problems.',
      category: 'troubleshooting',
      readTime: '4 min read',
      helpful: 15,
      lastUpdated: '2024-01-08'
    }
  ];

  const filteredArticles = articles.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         article.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <DashboardLayout>
      <div className="knowledge-base">
        <div className="kb-header">
          <h1>Knowledge Base</h1>
          <p>Find guides, tutorials, and answers to common questions</p>
          
          <div className="kb-search">
            <div className="search-box">
              <FiSearch className="search-icon" />
              <input
                type="text"
                placeholder="Search articles..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="search-input"
              />
            </div>
          </div>
        </div>

        <div className="kb-content">
          <div className="kb-sidebar">
            <div className="kb-categories">
              <h3>Categories</h3>
              <ul>
                {categories.map(category => (
                  <li key={category.id}>
                    <button
                      className={`category-btn ${selectedCategory === category.id ? 'active' : ''}`}
                      onClick={() => setSelectedCategory(category.id)}
                    >
                      <span>{category.name}</span>
                      <span className="count">{category.count}</span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="kb-actions">
              <button className="btn btn-primary">
                <FiPlus size={16} />
                New Article
              </button>
            </div>
          </div>

          <div className="kb-main">
            <div className="kb-results">
              <div className="results-header">
                <h2>
                  {selectedCategory === 'all' ? 'All Articles' : 
                   categories.find(c => c.id === selectedCategory)?.name}
                </h2>
                <span className="results-count">
                  {filteredArticles.length} article{filteredArticles.length !== 1 ? 's' : ''}
                </span>
              </div>

              <div className="articles-grid">
                {filteredArticles.map(article => (
                  <div key={article.id} className="article-card">
                    <div className="article-header">
                      <div className="article-icon">
                        <FiFileText />
                      </div>
                      <div className="article-meta">
                        <span className="read-time">{article.readTime}</span>
                        <span className="last-updated">Updated {article.lastUpdated}</span>
                      </div>
                    </div>
                    
                    <h3 className="article-title">{article.title}</h3>
                    <p className="article-excerpt">{article.excerpt}</p>
                    
                    <div className="article-footer">
                      <div className="helpful-count">
                        <FiHelpCircle size={16} />
                        <span>{article.helpful} found this helpful</span>
                      </div>
                      <button className="read-more-btn">Read More</button>
                    </div>
                  </div>
                ))}
              </div>

              {filteredArticles.length === 0 && (
                <div className="no-results">
                  <FiBook size={48} />
                  <h3>No articles found</h3>
                  <p>Try adjusting your search or browse different categories.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default KnowledgeBase;
