import React, { useState, useRef, useEffect } from 'react';
import { 
  FiMessageCircle, 
  FiX, 
  FiSend, 
  FiMic, 
  FiPaperclip, 
  FiSmile,
  FiZap,
  FiUser,
  FiCpu,
  FiMinimize2,
  FiMaximize2
} from 'react-icons/fi';
import './AIChat.css';

const AIChat = ({ embedded = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'ai',
      content: 'Hello! I\'m your AI assistant. How can I help you today?',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputMessage, setInputMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);
  const inputRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const suggestedQuestions = [
    "How do I create a new ticket?",
    "Show me my recent customer data",
    "What's my response time today?",
    "Help me set up automation",
    "Explain AI insights"
  ];

  const handleSendMessage = async (message = inputMessage) => {
    if (!message.trim()) return;

    const userMessage = {
      id: Date.now(),
      type: 'user',
      content: message,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMessage]);
    setInputMessage('');
    setIsTyping(true);
    setIsLoading(true);

    try {
      // Fetch AI response from Gemini
      const aiResponse = await fetchAIResponse(message);
      const aiMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: aiResponse,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      
      setMessages(prev => [...prev, aiMessage]);
    } catch (error) {
      console.error('Error:', error);
      const errorMessage = {
        id: Date.now() + 1,
        type: 'ai',
        content: "I'm sorry, I'm having trouble responding right now. Please try again.",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsTyping(false);
      setIsLoading(false);
    }
  };

  const fetchAIResponse = async (message) => {
    try {
      const response = await fetch('http://localhost:5000/api/ai/chat', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ 
          message,
          conversationHistory: messages.slice(-5) // Send last 5 messages for context
        })
      });

      const data = await response.json();
      
      if (data.success) {
        return data.data.message;
      } else {
        throw new Error(data.error || 'Failed to get AI response');
      }
    } catch (error) {
      console.error('Error fetching AI response:', error);
      return "I'm having trouble connecting to my AI brain right now. Please try again in a moment!";
    }
  };

  // Commented out for now
  const generateAIResponse = (message) => {
    const lowerMessage = message.toLowerCase();
    
    if (lowerMessage.includes('ticket') || lowerMessage.includes('create')) {
      return "I can help you create a ticket! You can either click the 'New Ticket' button in your dashboard or tell me the details and I'll create one for you. What's the issue you'd like to report?";
    }
    
    if (lowerMessage.includes('customer') || lowerMessage.includes('data')) {
      return "I can show you customer insights! Based on your recent data: You have 1,247 total customers, 892 are active, and 45 new customers this month. Would you like detailed analytics?";
    }
    
    if (lowerMessage.includes('response time') || lowerMessage.includes('performance')) {
      return "Your current performance metrics look great! Average response time is 2.3 minutes (target: <5min), and your first contact resolution rate is 89% - that's above the industry average of 70%!";
    }
    
    if (lowerMessage.includes('automation') || lowerMessage.includes('setup')) {
      return "I can help you set up automation! Here are some options: 1) Auto-categorize tickets by keywords 2) Set up email templates 3) Create workflow rules 4) Configure escalation paths. Which would you like to start with?";
    }
    
    if (lowerMessage.includes('insights') || lowerMessage.includes('ai')) {
      return "AI Insights use machine learning to analyze your support patterns. Currently showing: 📈 Ticket volume up 15% this week, ⭐ Customer satisfaction improved by 3%, ⚡ Response time reduced by 12 minutes. Want me to explain any of these?";
    }
    
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return "Hello! I'm here to help you manage your support desk more efficiently. I can assist with tickets, customer data, analytics, and much more. What would you like to do?";
    }
    
    return "I understand you're asking about: '" + message + "'. I'm constantly learning to better assist you. For now, I can help with tickets, customers, analytics, automation setup, and general support questions. Is there something specific I can help you with?";
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  if (embedded) {
    return (
      <div className="ai-chat-embedded">
        <div className="chat-messages">
          {messages.map(message => (
            <div key={message.id} className={`message ${message.type}`}>
              <div className="message-avatar">
                {message.type === 'ai' ? <FiCpu /> : <FiUser />}
              </div>
              <div className="message-content">
                <div className="message-text">{message.content}</div>
                <div className="message-time">{message.timestamp}</div>
              </div>
            </div>
          ))}
          {isTyping && (
            <div className="message ai typing">
              <div className="message-avatar">
                <FiCpu />
              </div>
              <div className="message-content">
                <div className="typing-indicator">
                  <span></span>
                  <span></span>
                  <span></span>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>
        
        <div className="chat-input-area">
          <div className="input-container">
            <input
              ref={inputRef}
              type="text"
              value={inputMessage}
              onChange={(e) => setInputMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              placeholder="Ask me anything..."
              className="chat-input"
            />
            <button 
              onClick={() => handleSendMessage()}
              disabled={!inputMessage.trim() || isLoading}
              className="send-button"
            >
              <FiSend />
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Chat Toggle Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="ai-chat-toggle"
          aria-label="Open AI Chat"
        >
          <FiMessageCircle size={24} />
          <span className="chat-badge">AI</span>
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className={`ai-chat-window ${isMinimized ? 'minimized' : ''}`}>
          {/* Chat Header */}
          <div className="chat-header">
            <div className="header-info">
              <FiZap className="ai-icon" />
              <div>
                <h4>QuickDesk AI</h4>
                <span className="status-indicator">● Online</span>
              </div>
            </div>
            <div className="header-actions">
              <button
                onClick={() => setIsMinimized(!isMinimized)}
                className="header-btn"
                aria-label={isMinimized ? "Maximize" : "Minimize"}
              >
                {isMinimized ? <FiMaximize2 size={16} /> : <FiMinimize2 size={16} />}
              </button>
              <button
                onClick={() => setIsOpen(false)}
                className="header-btn close-btn"
                aria-label="Close chat"
              >
                <FiX size={16} />
              </button>
            </div>
          </div>

          {/* Chat Content */}
          {!isMinimized && (
            <>
              {/* Messages Area */}
              <div className="chat-messages">
                {messages.map(message => (
                  <div key={message.id} className={`message ${message.type}`}>
                    <div className="message-avatar">
                      {message.type === 'ai' ? <FiCpu /> : <FiUser />}
                    </div>
                    <div className="message-content">
                      <div className="message-text">{message.content}</div>
                      <div className="message-time">{message.timestamp}</div>
                    </div>
                  </div>
                ))}
                
                {isTyping && (
                  <div className="message ai typing">
                    <div className="message-avatar">
                      <FiCpu />
                    </div>
                    <div className="message-content">
                      <div className="typing-indicator">
                        <span></span>
                        <span></span>
                        <span></span>
                      </div>
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Suggested Questions */}
              {messages.length <= 1 && (
                <div className="suggested-questions">
                  <p>Try asking:</p>
                  <div className="questions-grid">
                    {suggestedQuestions.map((question, index) => (
                      <button
                        key={index}
                        onClick={() => handleSendMessage(question)}
                        className="suggestion-btn"
                      >
                        {question}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input Area */}
              <div className="chat-input-area">
                <div className="input-container">
                  <button className="attachment-btn" aria-label="Attach file">
                    <FiPaperclip size={16} />
                  </button>
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    className="chat-input"
                  />
                  <button className="emoji-btn" aria-label="Add emoji">
                    <FiSmile size={16} />
                  </button>
                  <button className="voice-btn" aria-label="Voice message">
                    <FiMic size={16} />
                  </button>
                  <button 
                    onClick={() => handleSendMessage()}
                    disabled={!inputMessage.trim() || isLoading}
                    className="send-button"
                    aria-label="Send message"
                  >
                    <FiSend size={16} />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
};

export default AIChat;
