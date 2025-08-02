import mongoose from 'mongoose';
import User from '../models/User.js';
import dotenv from 'dotenv';

dotenv.config();

const init = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB for initialization');
    
    // Create test user if none exists
    const exists = await User.findOne({ email: 'admin@msme.com' });
    if (!exists) {
      await User.create({
        name: 'Admin',
        email: 'admin@msme.com',
        password: 'password123'
      });
      console.log('✅ Test user created');
    } else {
      console.log('ℹ️ Test user already exists');
    }
    
    await mongoose.disconnect();
    console.log('Disconnected from MongoDB');
  } catch (err) {
    console.error('Initialization error:', err);
    process.exit(1);
  }
};

init();