import express from 'express';
import { protect } from '../controllers/authController.js';
import {
  getDashboardStats,
  getTicketAnalytics,
  getCustomerInsights,
  getAgentPerformance
} from '../controllers/dashboardController.js';

const router = express.Router();

router.use(protect);

router.get('/stats', getDashboardStats);
router.get('/ticket-stats', getTicketAnalytics);
router.get('/customer-insights', getCustomerInsights);
router.get('/agent-performance', getAgentPerformance);

// Keep old routes for compatibility
router.get('/analytics', getTicketAnalytics);
router.get('/customers', getCustomerInsights);
router.get('/agents', getAgentPerformance);

export default router;
