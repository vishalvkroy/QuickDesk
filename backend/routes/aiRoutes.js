import express from 'express';
import { aiController, aiHealthCheck } from '../controllers/aiController.js';

const router = express.Router();

// AI Chat endpoint
router.post('/chat', aiController);

// AI Health check endpoint
router.get('/health', aiHealthCheck);

export default router;
