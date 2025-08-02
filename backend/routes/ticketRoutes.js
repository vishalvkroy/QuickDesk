import express from 'express';
import { protect, restrictTo } from '../controllers/authController.js';
import {
  getAllTickets,
  createTicket,
  getTicket,
  updateTicket,
  deleteTicket,
  getTicketStats,
  getMyTickets,
  getBusinessList,
  addTicketMessage,
  voteTicket,
  assignTicket,
  getTicketsByQueue,
  searchTickets,
  getTicketActivity,
  uploadAttachment,
  bulkUpdateTickets
} from '../controllers/ticketController.js';

const router = express.Router();

router.use(protect);

// Basic CRUD routes
router
  .route('/')
  .get(getAllTickets)
  .post(createTicket);

router
  .route('/:id')
  .get(getTicket)
  .patch(updateTicket)
  .delete(deleteTicket);

// Enhanced QuickDesk routes
router.get('/stats/overview', getTicketStats);
router.get('/my-tickets', getMyTickets);
router.get('/search', searchTickets);
router.get('/queue/:queueType', getTicketsByQueue);

// Ticket interaction routes
router.post('/:id/messages', addTicketMessage);
router.post('/:id/vote', voteTicket);
router.patch('/:id/assign', restrictTo('admin', 'support_agent'), assignTicket);
router.get('/:id/activity', getTicketActivity);

// File upload
router.post('/:id/attachments', uploadAttachment);

// Bulk operations (Admin only)
router.patch('/bulk/update', restrictTo('admin', 'support_agent'), bulkUpdateTickets);

// Legacy routes for backward compatibility
router.get('/businesses/list', getBusinessList);
router.get('/customer', getMyTickets);
router.get('/customer/stats', getTicketStats);
router.get('/business', getMyTickets);

export default router;
