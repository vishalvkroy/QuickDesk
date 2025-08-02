import express from 'express';
import {
  login,
  signup,
  googleLogin,
  forgotPassword,
  resetPassword,
  protect,
  getMe
} from '../controllers/authController.js';

const router = express.Router();

// Public routes
router.post('/signup', signup);
router.post('/login', login);
router.post('/google-login', googleLogin);
router.post('/forgot-password', forgotPassword);
router.patch('/reset-password/:token', resetPassword);

// Protected routes
router.get('/me', protect, getMe);

export default router;
