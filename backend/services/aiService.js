import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: 'gemini-1.5-flash' });

// Context for the AI assistant - tailored for support desk
const SYSTEM_CONTEXT = `You are QuickDesk AI, a professional customer support assistant for a helpdesk/ticketing system. 
You help users with:
- Creating and managing support tickets
- Understanding customer data and analytics
- Setting up automation and workflows
- Explaining system features
- Providing performance insights
- Troubleshooting issues

Always be helpful, professional, and concise. Provide actionable solutions when possible.`;

export const getAIResponse = async (message, conversationHistory = []) => {
  try {
    // Build the conversation context
    let prompt = SYSTEM_CONTEXT + '\n\n';
    
    // Add conversation history
    if (conversationHistory.length > 0) {
      prompt += 'Previous conversation:\n';
      conversationHistory.forEach((msg, index) => {
        if (index < 5) { // Keep only last 5 messages for context
          prompt += `${msg.type === 'user' ? 'User' : 'Assistant'}: ${msg.content}\n`;
        }
      });
      prompt += '\n';
    }
    
    prompt += `User: ${message}\nAssistant:`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();
    
    return text.trim();
  } catch (error) {
    console.error('Error fetching AI response:', error);
    
    // Fallback responses based on message content
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('ticket') || lowerMessage.includes('create')) {
      return "I can help you create a ticket! You can either click the 'New Ticket' button in your dashboard or tell me the details and I'll guide you through the process. What issue would you like to report?";
    }
    
    if (lowerMessage.includes('customer') || lowerMessage.includes('data')) {
      return "I can help you with customer insights! You can view customer data in your dashboard under the 'Customers' section. Would you like me to explain what metrics are available?";
    }
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return "Hello! I'm QuickDesk AI, your support assistant. I can help you with tickets, customer management, analytics, and system features. How can I assist you today?";
    }
    
    return "I'm temporarily having connection issues, but I'm here to help! Could you try rephrasing your question? I can assist with tickets, customers, analytics, and system features.";
  }
};

