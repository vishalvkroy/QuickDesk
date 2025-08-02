// Mock AI service - In production, integrate with OpenAI, Claude, or custom AI model
export const generateAISuggestions = async (description, category) => {
  try {
    // Simulate AI processing delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    // Mock AI suggestions based on category and description
    const suggestions = [];
    
    const keywords = description.toLowerCase();

    // Technical category suggestions
    if (category === 'technical') {
      if (keywords.includes('login') || keywords.includes('password')) {
        suggestions.push({
          type: 'Check password reset functionality',
          confidence: 0.85
        });
        suggestions.push({
          type: 'Verify account status and permissions',
          confidence: 0.78
        });
      } else if (keywords.includes('error') || keywords.includes('bug')) {
        suggestions.push({
          type: 'Review error logs and stack traces',
          confidence: 0.90
        });
        suggestions.push({
          type: 'Check system dependencies and versions',
          confidence: 0.75
        });
      } else if (keywords.includes('slow') || keywords.includes('performance')) {
        suggestions.push({
          type: 'Analyze system performance metrics',
          confidence: 0.88
        });
        suggestions.push({
          type: 'Review database query optimization',
          confidence: 0.70
        });
      }
    }

    // Billing category suggestions
    if (category === 'billing') {
      if (keywords.includes('payment') || keywords.includes('charge')) {
        suggestions.push({
          type: 'Review payment gateway logs',
          confidence: 0.92
        });
        suggestions.push({
          type: 'Check subscription status and billing cycle',
          confidence: 0.85
        });
      } else if (keywords.includes('refund')) {
        suggestions.push({
          type: 'Process refund according to policy',
          confidence: 0.95
        });
        suggestions.push({
          type: 'Document refund reason for analysis',
          confidence: 0.80
        });
      }
    }

    // General suggestions
    if (suggestions.length === 0) {
      suggestions.push({
        type: 'Gather more information from customer',
        confidence: 0.60
      });
      suggestions.push({
        type: 'Escalate to appropriate department',
        confidence: 0.55
      });
    }

    return suggestions;
  } catch (error) {
    console.error('AI suggestion generation failed:', error);
    return [];
  }
};

export const generateAutoReply = async (ticketDescription, category) => {
  try {
    // Mock auto-reply generation
    await new Promise(resolve => setTimeout(resolve, 800));

    const keywords = ticketDescription.toLowerCase();
    let reply = '';

    if (category === 'technical') {
      if (keywords.includes('login')) {
        reply = "Thank you for contacting us about your login issue. I've received your request and will help you resolve this quickly. As a first step, please try clearing your browser cache and cookies, then attempt to log in again. If the issue persists, I may need to reset your password. I'll get back to you within 2 hours with a solution.";
      } else if (keywords.includes('error')) {
        reply = "I understand you're experiencing an error with our system. Thank you for reporting this issue. I've escalated this to our technical team for immediate investigation. In the meantime, please try refreshing the page or logging out and back in. I'll update you on our progress within the next hour.";
      }
    } else if (category === 'billing') {
      if (keywords.includes('payment')) {
        reply = "Thank you for reaching out about your payment concern. I've received your inquiry and will review your account details right away. I'll check your payment history and resolve any billing issues within 24 hours. If you need immediate assistance, please don't hesitate to reply to this message.";
      }
    }

    if (!reply) {
      reply = "Thank you for contacting QuickDesk support. I've received your request and will review it carefully. A member of our team will respond to you within 4 hours during business hours. If this is urgent, please let us know and we'll prioritize your request.";
    }

    return reply;
  } catch (error) {
    console.error('Auto-reply generation failed:', error);
    return "Thank you for your message. We'll get back to you soon.";
  }
};

export const analyzeCustomerSentiment = async (message) => {
  try {
    // Mock sentiment analysis
    const keywords = message.toLowerCase();
    
    // Negative sentiment indicators
    const negativeWords = ['angry', 'frustrated', 'terrible', 'awful', 'hate', 'worst', 'horrible', 'disgusted'];
    const positiveWords = ['great', 'excellent', 'amazing', 'wonderful', 'love', 'perfect', 'fantastic', 'happy'];
    
    let sentiment = 'neutral';
    let confidence = 0.5;

    const negativeCount = negativeWords.filter(word => keywords.includes(word)).length;
    const positiveCount = positiveWords.filter(word => keywords.includes(word)).length;

    if (negativeCount > positiveCount) {
      sentiment = 'negative';
      confidence = Math.min(0.9, 0.6 + (negativeCount * 0.1));
    } else if (positiveCount > negativeCount) {
      sentiment = 'positive';
      confidence = Math.min(0.9, 0.6 + (positiveCount * 0.1));
    }

    return {
      sentiment,
      confidence,
      priority: sentiment === 'negative' && confidence > 0.7 ? 'high' : 'medium'
    };
  } catch (error) {
    console.error('Sentiment analysis failed:', error);
    return { sentiment: 'neutral', confidence: 0.5, priority: 'medium' };
  }
};
