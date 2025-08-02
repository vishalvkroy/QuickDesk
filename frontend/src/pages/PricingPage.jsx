import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  FiCheck, 
  FiX, 
  FiZap, 
  FiUsers, 
  FiTrendingUp,
  FiShield,
  FiHeadphones,
  FiSettings,
  FiMessageSquare,
  FiBarChart2,
  FiGlobe,
  FiStar
} from 'react-icons/fi';
import SimpleHeader from '../components/Layout/SimpleHeader';
import SimpleFooter from '../components/Layout/SimpleFooter';
import './PricingPage.css';

const PricingPage = () => {
  const [isAnnual, setIsAnnual] = useState(false);
  const [activeSection, setActiveSection] = useState('pricing');

  const plans = [
    {
      name: 'Free',
      description: 'Try Before You Buy',
      price: { monthly: 0, annual: 0 },
      badge: 'Perfect for Testing',
      badgeColor: 'bg-neutral-500',
      features: [
        { text: '50 chats/month', included: true },
        { text: 'Basic AI responses', included: true },
        { text: 'Email support', included: true },
        { text: 'Knowledge base access', included: true },
        { text: 'Custom branding', included: false },
        { text: 'API access', included: false },
        { text: 'Priority support', included: false },
        { text: 'Advanced analytics', included: false },
        { text: 'CRM integrations', included: false },
        { text: 'Custom AI training', included: false }
      ],
      cta: 'Start Free',
      ctaStyle: 'btn-outline'
    },
    {
      name: 'Growth',
      description: 'Best for Startups',
      price: { monthly: 99, annual: 79 },
      badge: 'Most Popular',
      badgeColor: 'bg-primary-500',
      popular: true,
      features: [
        { text: 'Unlimited chats', included: true },
        { text: 'Advanced AI with GPT-4', included: true },
        { text: 'Priority email & chat support', included: true },
        { text: 'Custom knowledge base', included: true },
        { text: 'Custom branding', included: true },
        { text: 'API access', included: true },
        { text: 'Basic analytics', included: true },
        { text: 'CRM integrations (5)', included: true },
        { text: 'Advanced analytics', included: false },
        { text: 'Dedicated AI training', included: false }
      ],
      cta: 'Start Growth Plan',
      ctaStyle: 'btn-primary'
    },
    {
      name: 'Enterprise',
      description: 'For Large Teams',
      price: { monthly: 'Custom', annual: 'Custom' },
      badge: 'Best Value',
      badgeColor: 'bg-accent-500',
      features: [
        { text: 'Everything in Growth', included: true },
        { text: 'Dedicated AI training', included: true },
        { text: '99.9% SLA guarantee', included: true },
        { text: 'Phone support', included: true },
        { text: 'Custom integrations', included: true },
        { text: 'Advanced security', included: true },
        { text: 'Advanced analytics', included: true },
        { text: 'Unlimited CRM integrations', included: true },
        { text: 'White-label solution', included: true },
        { text: 'Dedicated account manager', included: true }
      ],
      cta: 'Contact Sales',
      ctaStyle: 'btn-accent'
    }
  ];

  const features = [
    {
      icon: FiZap,
      title: 'AI-Powered Automation',
      description: 'Handle 80% of customer queries automatically with GPT-4 powered responses'
    },
    {
      icon: FiMessageSquare,
      title: 'Omnichannel Support',
      description: 'Manage conversations from email, chat, WhatsApp, and social media in one place'
    },
    {
      icon: FiBarChart2,
      title: 'Advanced Analytics',
      description: 'Get insights into customer satisfaction, response times, and team performance'
    },
    {
      icon: FiSettings,
      title: 'No-Code Setup',
      description: 'Get started in minutes with our intuitive drag-and-drop interface'
    }
  ];

  const testimonials = [
    {
      quote: "QuickDesk AI reduced our support tickets by 75% in the first month. The ROI is incredible!",
      author: "Sarah Chen",
      role: "Customer Success Manager",
      company: "TechStart Inc",
      rating: 5
    },
    {
      quote: "The AI understands context better than any solution we've tried. Our customers love the instant responses.",
      author: "Marcus Johnson",
      role: "Support Director",
      company: "GrowthCorp",
      rating: 5
    }
  ];

  const faqs = [
    {
      question: "How long does AI training take?",
      answer: "Just 2 hours to reach basic accuracy, and the AI continues to improve daily as it learns from your interactions."
    },
    {
      question: "Can I edit AI responses?",
      answer: "Yes! Click any AI response to customize it. You can also set up custom templates and workflows."
    },
    {
      question: "What integrations do you support?",
      answer: "We integrate with 50+ tools including Shopify, Salesforce, HubSpot, Slack, and all major email providers."
    },
    {
      question: "Is there a setup fee?",
      answer: "No setup fees for any plan. We'll help you get started for free, including data migration assistance."
    },
    {
      question: "Can I cancel anytime?",
      answer: "Yes, you can cancel your subscription at any time. No long-term contracts required."
    }
  ];

  return (
    <div className="pricing-page">
      <SimpleHeader />
      
      {/* Hero Section */}
      <section className="pricing-hero">
        <div className="container">
          <div className="hero-content">
            <h1>Simple, Transparent Pricing</h1>
            <p>Choose the perfect plan to automate your customer support like Fortune 500 companies</p>
            
            {/* Billing Toggle */}
            <div className="billing-toggle">
              <span className={!isAnnual ? 'active' : ''}>Monthly</span>
              <button 
                className="toggle-switch"
                onClick={() => setIsAnnual(!isAnnual)}
              >
                <div className={`toggle-slider ${isAnnual ? 'annual' : 'monthly'}`} />
              </button>
              <span className={isAnnual ? 'active' : ''}>
                Annual 
                <span className="discount-badge">Save 20%</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="pricing-plans">
        <div className="container">
          <div className="plans-grid">
            {plans.map((plan, index) => (
              <div key={index} className={`plan-card ${plan.popular ? 'popular' : ''}`}>
                {plan.badge && (
                  <div className={`plan-badge ${plan.badgeColor}`}>
                    {plan.badge}
                  </div>
                )}
                
                <div className="plan-header">
                  <h3>{plan.name}</h3>
                  <p className="plan-description">{plan.description}</p>
                  <div className="plan-price">
                    {typeof plan.price.monthly === 'number' ? (
                      <>
                        <span className="currency">$</span>
                        <span className="amount">
                          {isAnnual ? plan.price.annual : plan.price.monthly}
                        </span>
                        <span className="period">/{isAnnual ? 'year' : 'month'}</span>
                      </>
                    ) : (
                      <span className="custom-price">{plan.price.monthly}</span>
                    )}
                  </div>
                  {isAnnual && typeof plan.price.monthly === 'number' && plan.price.monthly > 0 && (
                    <div className="savings">
                      Save ${(plan.price.monthly - plan.price.annual) * 12}/year
                    </div>
                  )}
                </div>

                <div className="plan-features">
                  <ul>
                    {plan.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className={feature.included ? 'included' : 'not-included'}>
                        {feature.included ? (
                          <FiCheck className="feature-icon included" />
                        ) : (
                          <FiX className="feature-icon not-included" />
                        )}
                        <span>{feature.text}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="plan-cta">
                  <Link to="/signup" className={`btn ${plan.ctaStyle} full-width`}>
                    {plan.cta}
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="pricing-features">
        <div className="container">
          <div className="section-header">
            <h2>Everything you need to automate support</h2>
            <p>Powerful features that scale with your business</p>
          </div>
          
          <div className="features-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="feature-item">
                  <div className="feature-icon">
                    <Icon size={24} />
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="pricing-testimonials">
        <div className="container">
          <div className="section-header">
            <h2>Trusted by 5,000+ businesses worldwide</h2>
          </div>
          
          <div className="testimonials-grid">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="testimonial-card">
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FiStar key={i} className="star filled" />
                  ))}
                </div>
                <blockquote>"{testimonial.quote}"</blockquote>
                <div className="testimonial-author">
                  <div>
                    <cite>{testimonial.author}</cite>
                    <div className="author-role">
                      {testimonial.role} at {testimonial.company}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="pricing-faq">
        <div className="container">
          <div className="section-header">
            <h2>Frequently Asked Questions</h2>
          </div>
          
          <div className="faq-grid">
            {faqs.map((faq, index) => (
              <div key={index} className="faq-item">
                <h3>{faq.question}</h3>
                <p>{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="pricing-cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to transform your customer support?</h2>
            <p>Join thousands of businesses using QuickDesk AI to provide better, faster support.</p>
            <div className="cta-buttons">
              <Link to="/signup" className="btn btn-primary large">
                Start Free Trial
              </Link>
              <Link to="/demo" className="btn btn-outline large">
                Book a Demo
              </Link>
            </div>
          </div>
        </div>
      </section>

      <SimpleFooter />
    </div>
  );
};

export default PricingPage;
