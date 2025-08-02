import express from 'express';
import { protect, restrictTo } from '../controllers/authController.js';
import {
  getAllCategories,
  createCategory,
  getCategory,
  updateCategory,
  deleteCategory,
  getCategoryStats
} from '../controllers/categoryController.js';

const router = express.Router();

router.use(protect);

// Public routes (for all users)
router.get('/', getAllCategories);
router.get('/:id', getCategory);

// Admin only routes
router.use(restrictTo('admin'));

router.post('/', createCategory);
router.patch('/:id', updateCategory);
router.delete('/:id', deleteCategory);
router.get('/:id/stats', getCategoryStats);

export default router;
