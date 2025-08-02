import Category from '../models/Category.js';
import Ticket from '../models/Ticket.js';

// Get all categories
export const getAllCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({ isActive: true })
      .sort('sortOrder name')
      .select('name description color icon isActive sortOrder');

    res.status(200).json({
      status: 'success',
      results: categories.length,
      data: {
        categories
      }
    });
  } catch (err) {
    next(err);
  }
};

// Get single category
export const getCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        status: 'fail',
        message: 'No category found with that ID'
      });
    }

    res.status(200).json({
      status: 'success',
      data: {
        category
      }
    });
  } catch (err) {
    next(err);
  }
};

// Create new category (Admin only)
export const createCategory = async (req, res, next) => {
  try {
    const { name, description, color, icon, sortOrder } = req.body;

    const newCategory = await Category.create({
      name,
      description,
      color: color || '#6366f1',
      icon: icon || 'FiTag',
      sortOrder: sortOrder || 0,
      createdBy: req.user._id
    });

    res.status(201).json({
      status: 'success',
      data: {
        category: newCategory
      }
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({
        status: 'fail',
        message: 'Category name already exists'
      });
    }
    next(err);
  }
};

// Update category (Admin only)
export const updateCategory = async (req, res, next) => {
  try {
    const allowedUpdates = ['name', 'description', 'color', 'icon', 'isActive', 'sortOrder', 'sla'];
    const updates = {};

    Object.keys(req.body).forEach(key => {
      if (allowedUpdates.includes(key)) {
        updates[key] = req.body[key];
      }
    });

    const category = await Category.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!category) {
      return res.status(404).json({
        status: 'fail',
        message: 'No category found with that ID'
      });
    }

    res.status(200).json({
      status: 'success',
      data: {
        category
      }
    });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({
        status: 'fail',
        message: 'Category name already exists'
      });
    }
    next(err);
  }
};

// Delete category (Admin only)
export const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        status: 'fail',
        message: 'No category found with that ID'
      });
    }

    // Check if category is being used by any tickets
    const ticketCount = await Ticket.countDocuments({ category: category.name });
    
    if (ticketCount > 0) {
      return res.status(400).json({
        status: 'fail',
        message: `Cannot delete category. It is being used by ${ticketCount} tickets. Please reassign those tickets first.`
      });
    }

    await Category.findByIdAndDelete(req.params.id);

    res.status(204).json({
      status: 'success',
      data: null
    });
  } catch (err) {
    next(err);
  }
};

// Get category statistics
export const getCategoryStats = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);

    if (!category) {
      return res.status(404).json({
        status: 'fail',
        message: 'No category found with that ID'
      });
    }

    // Get ticket statistics for this category
    const stats = await Ticket.aggregate([
      { $match: { category: category.name } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          avgResolutionTime: { $avg: '$resolution.resolutionTime' }
        }
      }
    ]);

    const totalTickets = await Ticket.countDocuments({ category: category.name });
    const openTickets = await Ticket.countDocuments({ 
      category: category.name, 
      status: { $in: ['open', 'in-progress'] } 
    });

    // Calculate average resolution time
    const resolvedTickets = await Ticket.find({
      category: category.name,
      'resolution.resolutionTime': { $exists: true }
    });

    const avgResolutionTime = resolvedTickets.length > 0
      ? resolvedTickets.reduce((sum, ticket) => sum + ticket.resolution.resolutionTime, 0) / resolvedTickets.length
      : 0;

    // Update category stats
    await Category.findByIdAndUpdate(req.params.id, {
      'stats.totalTickets': totalTickets,
      'stats.openTickets': openTickets,
      'stats.avgResolutionTime': Math.round(avgResolutionTime)
    });

    res.status(200).json({
      status: 'success',
      data: {
        category: category.name,
        stats: {
          totalTickets,
          openTickets,
          avgResolutionTime: Math.round(avgResolutionTime),
          statusBreakdown: stats
        }
      }
    });
  } catch (err) {
    next(err);
  }
};
