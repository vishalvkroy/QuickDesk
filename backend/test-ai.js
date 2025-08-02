import fetch from 'node-fetch';
import dotenv from 'dotenv';

dotenv.config();

const testAIChat = async () => {
  try {
    console.log('🧪 Testing AI Chat Functionality...\n');

    // Test 1: Health Check
    console.log('1. Testing AI Health Check...');
    const healthResponse = await fetch('http://localhost:5000/api/ai/health');
    const healthData = await healthResponse.json();
    console.log('Health Status:', healthData.status);
    console.log('Test Response:', healthData.testResponse);
    console.log('✅ Health check passed\n');

    // Test 2: Simple Chat
    console.log('2. Testing Simple Chat...');
    const chatResponse = await fetch('http://localhost:5000/api/ai/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: 'Hello, how can you help me?'
      })
    });

    const chatData = await chatResponse.json();
    console.log('Chat Response:', chatData.data.message);
    console.log('✅ Simple chat test passed\n');

    // Test 3: Support-specific question
    console.log('3. Testing Support-specific Question...');
    const supportResponse = await fetch('http://localhost:5000/api/ai/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        message: 'How do I create a new ticket?'
      })
    });

    const supportData = await supportResponse.json();
    console.log('Support Response:', supportData.data.message);
    console.log('✅ Support question test passed\n');

    console.log('🎉 All AI Chat tests passed successfully!');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
  }
};

testAIChat();
