import React from 'react';
import SimpleHeader from '../components/Layout/SimpleHeader';
import SimpleFooter from '../components/Layout/SimpleFooter';

const BlogPage = () => {
  const blogPosts = [
    {
      title: "AI vs Human Support: When to Use Which",
      excerpt: "Learn the best practices for combining AI automation with human touch in customer support.",
      date: "2024-01-15",
      author: "Sarah Johnson"
    },
    {
      title: "How TechCorp Reduced Costs by 40%",
      excerpt: "A case study on implementing AI-powered customer support automation.",
      date: "2024-01-10",
      author: "Mike Davis"
    },
    {
      title: "2025 Customer Support Trends",
      excerpt: "Predictions and insights for the future of customer support technology.",
      date: "2024-01-05",
      author: "Emma Wilson"
    }
  ];

  return (
    <div className="blog-page">
      <SimpleHeader />
      <main>
        <section className="blog-hero">
          <div className="container">
            <h1>QuickDesk Blog</h1>
            <p>Insights, tips, and best practices for customer support automation</p>
          </div>
        </section>
        <section className="blog-content">
          <div className="container">
            <div className="blog-grid">
              {blogPosts.map((post, index) => (
                <article key={index} className="blog-card">
                  <h2>{post.title}</h2>
                  <p className="blog-excerpt">{post.excerpt}</p>
                  <div className="blog-meta">
                    <span className="blog-date">{post.date}</span>
                    <span className="blog-author">by {post.author}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SimpleFooter />
    </div>
  );
};

export default BlogPage;
