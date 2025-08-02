import Ticket from '../models/Ticket.js';
import User from '../models/User.js';
import Category from '../models/Category.js';
import sendEmail from '../utils/email.js';
import multer from 'multer';
import { v2 as cloudinary } from 'cloudinary';

// Configure multer for file uploads
const storage = multer.memoryStorage();
const upload = multer({ 
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, // 10MB limit
  fileFilter: (req, file, cb) => {
    // Allow common file types
    const allowedTypes = /jpeg|jpg|png|gif|pdf|doc|docx|txt|csv|xlsx/;
    const extname = allowedTypes.test(file.originalname.toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);
    
    if (mimetype && extname) {
      return cb(null, true);
    } else {
      cb(new Error('Only specific file types are allowed'));
    }
  }
});

// Email notification helper
const sendTicketNotification = async (ticket, type, recipient) => {
  const emailTemplates = {
    created: {
      subject: `New Ticket Created - ${ticket.ticketNumber}`,
      message: `A new ticket has been created:\n\nTicket: ${ticket.ticketNumber}\nSubject: ${ticket.subject}\nPriority: ${ticket.priority}\nStatus: ${ticket.status}`
    },
    updated: {
      subject: `Ticket Updated - ${ticket.ticketNumber}`,
      message: `Your ticket has been updated:\n\nTicket: ${ticket.ticketNumber}\nSubject: ${ticket.subject}\nNew Status: ${ticket.status}`
    },
    assigned: {
      subject: `Ticket Assigned - ${ticket.ticketNumber}`,
      message: `A ticket has been assigned to you:\n\nTicket: ${ticket.ticketNumber}\nSubject: ${ticket.subject}\nPriority: ${ticket.priority}`
    }
  };

  const template = emailTemplates[type];
  if (template && recipient.preferences?.notifications?.email) {
    await sendEmail({
      email: recipient.email,
      subject: template.subject,
      message: template.message
    });
  }
};

// Get all tickets with filtering, sorting, and pagination
export const getAllTickets = async (req, res, next) => {
  try {
    // Build query
    const queryObj = { ...req.query, business: req.user.userType === 'business' ? req.user._id : undefined };
    const excludedFields = ['page', 'sort', 'limit', 'fields'];
    excludedFields.forEach(el => delete queryObj[el]);

    // Advanced filtering
    let queryStr = JSON.stringify(queryObj);
    queryStr = queryStr.replace(/\b(gte|gt|lte|lt)\b/g, match => `$${match}`);

    let query = Ticket.find(JSON.parse(queryStr));

    // Sorting
    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-createdAt');
    }

    // Field limiting
    if (req.query.fields) {
      const fields = req.query.fields.split(',').join(' ');
      query = query.select(fields);
    }

    // Pagination
    const page = req.query.page * 1 || 1;
    const limit = req.query.limit * 1 || 10;
    const skip = (page - 1) * limit;

    query = query.skip(skip).limit(limit);

    // Execute query
    const tickets = await query;
    const total = await Ticket.countDocuments(JSON.parse(queryStr));

    res.status(200).json({
      status: 'success',
      results: tickets.length,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      },
      data: {
        tickets
      }
    });
  } catch (err) {
    next(err);
  }
};

// Get single ticket
export const getTicket = async (req, res, next) => {
  try {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        status: 'fail',
        message: 'No ticket found with that ID'
      });
    }

    res.status(200).json({
      status: 'success',
      data: {
        ticket
      }
    });
  } catch (err) {
    next(err);
  }
};

// Create new ticket
export const createTicket = async (req, res, next) => {
  try {
    console.log('Create ticket request:', req.body);
    console.log('User:', req.user);
    const { subject, description, priority, category } = req.body;
    const userId = req.user._id;
    const isCustomer = req.user.userType === 'customer';
    const businessId = isCustomer ? req.body.businessId : userId;

    if (isCustomer && !businessId) {
      return res.status(400).json({
        status: 'fail',
        message: 'Please specify the business ID to assign this ticket to.'
      });
    }

    // Create ticket
    const newTicket = await Ticket.create({
      subject,
      description,
      customer: isCustomer ? userId : req.body.customerId,
      business: businessId,
      priority: priority || 'medium',
      category: category || 'general',
      assignedTo: req.body.assignedTo || null
    });

    // Populate the ticket
    await newTicket.populate('customer assignedTo business');

    res.status(201).json({
      status: 'success',
      data: {
        ticket: newTicket
      }
    });
  } catch (err) {
    console.error('Create ticket error:', err);
    return res.status(500).json({
      status: 'error',
      message: 'Internal server error during ticket creation',
      error: err.message
    });
  }
};

// Update ticket
export const updateTicket = async (req, res, next) => {
  try {
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        status: 'fail',
        message: 'No ticket found with that ID'
      });
    }

    // Track first response
    if (!ticket.firstResponseAt && req.body.message) {
      ticket.firstResponseAt = new Date();
    }

    // Add message if provided
    if (req.body.message) {
      ticket.messages.push({
        sender: req.user._id,
        message: req.body.message,
        isInternal: req.body.isInternal || false
      });
    }

    // Update status if provided
    if (req.body.status) {
      ticket.status = req.body.status;
      
      // If resolving ticket
      if (req.body.status === 'resolved' && !ticket.resolution.resolvedAt) {
        ticket.resolution = {
          message: req.body.resolutionMessage || 'Ticket resolved',
          resolvedBy: req.user._id,
          resolvedAt: new Date(),
          resolutionTime: Math.round((Date.now() - ticket.createdAt) / (1000 * 60))
        };

        // Update customer resolved tickets count (if tracking in User model)
        // const customer = await User.findById(ticket.customer);
        // if (customer) {
        //   customer.resolvedTickets = (customer.resolvedTickets || 0) + 1;
        //   await customer.save();
        // }
      }
    }

    // Update other fields
    const allowedUpdates = ['priority', 'category', 'assignedTo', 'tags', 'escalated'];
    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        ticket[field] = req.body[field];
      }
    });

    await ticket.save();

    res.status(200).json({
      status: 'success',
      data: {
        ticket
      }
    });
  } catch (err) {
    next(err);
  }
};

// Delete ticket
export const deleteTicket = async (req, res, next) => {
  try {
    const ticket = await Ticket.findByIdAndDelete(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        status: 'fail',
        message: 'No ticket found with that ID'
      });
    }

    res.status(204).json({
      status: 'success',
      data: null
    });
  } catch (err) {
    next(err);
  }
};

// Get ticket statistics
export const getTicketStats = async (req, res, next) => {
  try {
    const matchCondition = req.user.userType === 'business' 
      ? { business: req.user._id }
      : { customer: req.user._id };

    const stats = await Ticket.aggregate([
      { $match: matchCondition },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          avgResolutionTime: { $avg: '$resolution.resolutionTime' }
        }
      }
    ]);

    const priorityStats = await Ticket.aggregate([
      { $match: matchCondition },
      {
        $group: {
          _id: '$priority',
          count: { $sum: 1 }
        }
      }
    ]);

    res.status(200).json({
      status: 'success',
      data: {
        statusStats: stats,
        priorityStats
      }
    });
  } catch (err) {
    next(err);
  }
};

// Get customer's own tickets
export const getMyTickets = async (req, res, next) => {
  try {
    const query = req.user.userType === 'customer' 
      ? { customer: req.user._id }
      : { business: req.user._id };

    const tickets = await Ticket.find(query)
      .sort('-createdAt')
      .limit(req.query.limit * 1 || 10);

    res.status(200).json({
      status: 'success',
      results: tickets.length,
      data: {
        tickets
      }
    });
  } catch (err) {
    next(err);
  }
};

// Get list of businesses for customers to submit tickets to
export const getBusinessList = async (req, res, next) => {
  try {
    const businesses = await User.find(
      { userType: 'business', emailVerified: true },
      'businessName businessType email _id'
    ).sort('businessName');

    res.status(200).json({
      status: 'success',
      results: businesses.length,
      data: {
        businesses
      }
    });
  } catch (err) {
    next(err);
  }
};

// Add message to ticket
export const addTicketMessage = async (req, res, next) => {
  try {
    const { content, isInternal } = req.body;
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        status: 'fail',
        message: 'No ticket found with that ID'
      });
    }

    // Check permissions - users can only reply to their own tickets
    const isOwner = ticket.customer.toString() === req.user._id.toString() || 
                   ticket.business.toString() === req.user._id.toString();
    const isAgent = req.user.isSupportAgent() || req.user.isAdmin();

    if (!isOwner && !isAgent) {
      return res.status(403).json({
        status: 'fail',
        message: 'You can only reply to your own tickets'
      });
    }

    // Add message
    ticket.messages.push({
      sender: req.user._id,
      message: content,
      isInternal: isInternal || false,
      timestamp: new Date()
    });

    // Update reply count and last activity
    ticket.replyCount = ticket.messages.length;
    ticket.lastUpdated = new Date();

    // Track first response if from support
    if (!ticket.firstResponseAt && (isAgent || ticket.business.toString() === req.user._id.toString())) {
      ticket.firstResponseAt = new Date();
    }

    await ticket.save();

    // Send notification to relevant parties
    try {
      if (isOwner && ticket.assignedTo) {
        const assignedAgent = await User.findById(ticket.assignedTo);
        await sendTicketNotification(ticket, 'updated', assignedAgent);
      } else if (isAgent) {
        const customer = await User.findById(ticket.customer);
        await sendTicketNotification(ticket, 'updated', customer);
      }
    } catch (emailErr) {
      console.error('Email notification failed:', emailErr);
    }

    res.status(200).json({
      status: 'success',
      data: {
        ticket
      }
    });
  } catch (err) {
    next(err);
  }
};

// Vote on ticket (upvote/downvote)
export const voteTicket = async (req, res, next) => {
  try {
    const { voteType } = req.body; // 'up' or 'down'
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        status: 'fail',
        message: 'No ticket found with that ID'
      });
    }

    const userId = req.user._id;

    // Remove existing votes from this user
    ticket.votes.upvotes = ticket.votes.upvotes.filter(vote => vote.user.toString() !== userId.toString());
    ticket.votes.downvotes = ticket.votes.downvotes.filter(vote => vote.user.toString() !== userId.toString());

    // Add new vote
    if (voteType === 'up') {
      ticket.votes.upvotes.push({ user: userId, votedAt: new Date() });
    } else if (voteType === 'down') {
      ticket.votes.downvotes.push({ user: userId, votedAt: new Date() });
    }

    await ticket.save();

    res.status(200).json({
      status: 'success',
      data: {
        upvotes: ticket.upvoteCount,
        downvotes: ticket.downvoteCount,
        netVotes: ticket.netVotes
      }
    });
  } catch (err) {
    next(err);
  }
};

// Assign ticket to agent
export const assignTicket = async (req, res, next) => {
  try {
    const { agentId } = req.body;
    const ticket = await Ticket.findById(req.params.id);

    if (!ticket) {
      return res.status(404).json({
        status: 'fail',
        message: 'No ticket found with that ID'
      });
    }

    // Verify agent exists and has proper role
    const agent = await User.findById(agentId);
    if (!agent || (!agent.isSupportAgent() && !agent.isAdmin())) {
      return res.status(400).json({
        status: 'fail',
        message: 'Invalid agent ID or user is not a support agent'
      });
    }

    ticket.assignedTo = agentId;
    ticket.status = 'in-progress';
    await ticket.save();

    // Send notification to assigned agent
    try {
      await sendTicketNotification(ticket, 'assigned', agent);
    } catch (emailErr) {
      console.error('Email notification failed:', emailErr);
    }

    res.status(200).json({
      status: 'success',
      data: {
        ticket
      }
    });
  } catch (err) {
    next(err);
  }
};

// Get tickets by queue type
export const getTicketsByQueue = async (req, res, next) => {
  try {
    const { queueType } = req.params;
    let query = {};

    switch (queueType) {
      case 'my-tickets':
        if (req.user.userType === 'customer') {
          query = { customer: req.user._id };
        } else {
          query = { assignedTo: req.user._id };
        }
        break;
      case 'unassigned':
        query = { assignedTo: null, status: 'open' };
        break;
      case 'open':
        query = { status: 'open' };
        break;
      case 'in-progress':
        query = { status: 'in-progress' };
        break;
      case 'resolved':
        query = { status: 'resolved' };
        break;
      default:
        query = {};
    }

    // Apply user-specific filters
    if (req.user.userType === 'customer') {
      query.customer = req.user._id;
    } else if (req.user.userType === 'business' && !req.user.isAdmin()) {
      query.business = req.user._id;
    }

    const tickets = await Ticket.find(query)
      .sort('-lastUpdated')
      .limit(req.query.limit * 1 || 50);

    res.status(200).json({
      status: 'success',
      results: tickets.length,
      data: {
        tickets
      }
    });
  } catch (err) {
    next(err);
  }
};

// Search tickets
export const searchTickets = async (req, res, next) => {
  try {
    const { q, status, priority, category, sortBy } = req.query;
    
    let query = {};
    
    // Text search
    if (q) {
      query.$or = [
        { subject: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { ticketNumber: { $regex: q, $options: 'i' } }
      ];
    }
    
    // Filter by status
    if (status) query.status = status;
    
    // Filter by priority
    if (priority) query.priority = priority;
    
    // Filter by category
    if (category) query.category = category;
    
    // Apply user-specific filters
    if (req.user.userType === 'customer') {
      query.customer = req.user._id;
    } else if (req.user.userType === 'business' && !req.user.isAdmin()) {
      query.business = req.user._id;
    }
    
    let sortOption = '-lastUpdated';
    if (sortBy === 'replies') sortOption = '-replyCount';
    if (sortBy === 'votes') sortOption = '-votes.upvotes';
    if (sortBy === 'created') sortOption = '-createdAt';
    
    const tickets = await Ticket.find(query)
      .sort(sortOption)
      .limit(req.query.limit * 1 || 20);
    
    res.status(200).json({
      status: 'success',
      results: tickets.length,
      data: {
        tickets
      }
    });
  } catch (err) {
    next(err);
  }
};

// Get ticket activity/timeline
export const getTicketActivity = async (req, res, next) => {
  try {
    const ticket = await Ticket.findById(req.params.id)
      .populate('messages.sender', 'name email')
      .populate('assignedTo', 'name email')
      .populate('customer', 'name email')
      .populate('business', 'name email businessName');

    if (!ticket) {
      return res.status(404).json({
        status: 'fail',
        message: 'No ticket found with that ID'
      });
    }

    // Build activity timeline
    const activities = [];
    
    // Add creation activity
    activities.push({
      type: 'created',
      timestamp: ticket.createdAt,
      user: ticket.customer,
      description: 'Ticket created'
    });
    
    // Add messages as activities
    ticket.messages.forEach(message => {
      activities.push({
        type: message.isInternal ? 'internal_note' : 'message',
        timestamp: message.timestamp,
        user: message.sender,
        description: message.message
      });
    });
    
    // Sort by timestamp
    activities.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));

    res.status(200).json({
      status: 'success',
      data: {
        ticket,
        activities
      }
    });
  } catch (err) {
    next(err);
  }
};

// Upload attachment
export const uploadAttachment = [upload.single('attachment'), async (req, res, next) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        status: 'fail',
        message: 'No file uploaded'
      });
    }

    const ticket = await Ticket.findById(req.params.id);
    if (!ticket) {
      return res.status(404).json({
        status: 'fail',
        message: 'No ticket found with that ID'
      });
    }

    // Upload to Cloudinary
    const result = await new Promise((resolve, reject) => {
      cloudinary.uploader.upload_stream(
        { resource_type: 'auto' },
        (error, result) => {
          if (error) reject(error);
          else resolve(result);
        }
      ).end(req.file.buffer);
    });

    // Add attachment to ticket
    ticket.attachments.push({
      filename: req.file.originalname,
      url: result.secure_url,
      size: req.file.size,
      mimeType: req.file.mimetype,
      uploadedAt: new Date()
    });

    await ticket.save();

    res.status(200).json({
      status: 'success',
      data: {
        attachment: {
          filename: req.file.originalname,
          url: result.secure_url,
          size: req.file.size
        }
      }
    });
  } catch (err) {
    next(err);
  }
}];

// Bulk update tickets
export const bulkUpdateTickets = async (req, res, next) => {
  try {
    const { ticketIds, updates } = req.body;
    
    if (!ticketIds || !Array.isArray(ticketIds) || ticketIds.length === 0) {
      return res.status(400).json({
        status: 'fail',
        message: 'Please provide valid ticket IDs'
      });
    }

    const allowedUpdates = ['status', 'priority', 'assignedTo', 'category'];
    const validUpdates = {};
    
    Object.keys(updates).forEach(key => {
      if (allowedUpdates.includes(key)) {
        validUpdates[key] = updates[key];
      }
    });

    if (Object.keys(validUpdates).length === 0) {
      return res.status(400).json({
        status: 'fail',
        message: 'No valid updates provided'
      });
    }

    const result = await Ticket.updateMany(
      { _id: { $in: ticketIds } },
      { $set: validUpdates }
    );

    res.status(200).json({
      status: 'success',
      data: {
        modifiedCount: result.modifiedCount,
        matchedCount: result.matchedCount
      }
    });
  } catch (err) {
    next(err);
  }
};
