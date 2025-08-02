import { getAIResponse } from '../services/aiService.js';

export const aiController = async (req, res) => {
  try {
    const { message, conversationHistory } = req.body;

    // Validate request
    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Message is required and cannot be empty'
      });
    }

    // Validate message length
    if (message.length > 1000) {
      return res.status(400).json({
        success: false,
        error: 'Message too long. Please keep it under 1000 characters.'
      });
    }

    // Get AI response
    const aiResponse = await getAIResponse(message.trim(), conversationHistory || []);

    // Log the interaction for monitoring
    console.log(`AI Chat - User: ${message.substring(0, 50)}${message.length > 50 ? '...' : ''}`);
    console.log(`AI Chat - Response: ${aiResponse.substring(0, 50)}${aiResponse.length > 50 ? '...' : ''}`);

    res.json({
      success: true,
      data: {
        message: aiResponse,
        timestamp: new Date().toISOString()
      }
    });
  } catch (error) {
    console.error('AI Controller Error:', error);
    
    res.status(500).json({
      success: false,
      error: 'Sorry, I encountered an error while processing your request. Please try again.',
      details: process.env.NODE_ENV === 'development' ? error.message : undefined
    });
  }
};

// Health check for AI service
export const aiHealthCheck = async (req, res) => {
  try {
    // Test a simple AI request
    const testResponse = await getAIResponse('Hello, are you working?');
    
    res.json({
      success: true,
      status: 'healthy',
      message: 'AI service is operational',
      testResponse: testResponse.substring(0, 100) + (testResponse.length > 100 ? '...' : '')
    });
  } catch (error) {
    console.error('AI Health Check Error:', error);
    
    res.status(503).json({
      success: false,
      status: 'unhealthy',
      error: 'AI service is currently unavailable'
    });
  }
};
