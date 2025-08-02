import mongoose from 'mongoose';

const ticketSchema = new mongoose.Schema({
  ticketNumber: {
    type: String,
    unique: true,
    required: true
  },
  subject: {
    type: String,
    required: [true, 'Please provide ticket subject'],
    trim: true,
    maxlength: [200, 'Subject cannot be longer than 200 characters']
  },
  description: {
    type: String,
    required: [true, 'Please provide ticket description'],
    maxlength: [5000, 'Description cannot be longer than 5000 characters']
  },
  customer: {
    type: mongoose.Schema.ObjectId,
    ref: 'User', // Changed to User to support both customer and business users
    required: [true, 'Ticket must belong to a customer']
  },
  business: {
    type: mongoose.Schema.ObjectId,
    ref: 'User', // Business that owns this ticket
    required: [true, 'Ticket must belong to a business']
  },
  assignedTo: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    default: null
  },
  status: {
    type: String,
    enum: ['open', 'in-progress', 'pending', 'resolved', 'closed'],
    default: 'open'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  category: {
    type: String,
    enum: ['technical', 'billing', 'general', 'feature-request', 'bug-report', 'other'],
    default: 'general'
  },
  channel: {
    type: String,
    enum: ['email', 'chat', 'phone', 'web', 'api'],
    default: 'web'
  },
  tags: [String],
  attachments: [{
    filename: String,
    url: String,
    size: Number,
    mimeType: String,
    uploadedAt: {
      type: Date,
      default: Date.now
    }
  }],
  messages: [{
    sender: {
      type: mongoose.Schema.ObjectId,
      ref: 'User',
      required: true
    },
    message: {
      type: String,
      required: true,
      maxlength: [5000, 'Message cannot exceed 5000 characters']
    },
    isInternal: {
      type: Boolean,
      default: false
    },
    timestamp: {
      type: Date,
      default: Date.now
    },
    attachments: [{
      filename: String,
      url: String,
      size: Number,
      mimeType: String
    }]
  }],
  resolution: {
    message: String,
    resolvedBy: {
      type: mongoose.Schema.ObjectId,
      ref: 'User'
    },
    resolvedAt: Date,
    resolutionTime: Number // in minutes
  },
  satisfaction: {
    rating: {
      type: Number,
      min: 1,
      max: 5
    },
    feedback: String,
    submittedAt: Date
  },
  sla: {
    responseTime: Number, // in minutes
    resolutionTime: Number, // in minutes
    breached: {
      type: Boolean,
      default: false
    }
  },
  // Voting system for tickets
  votes: {
    upvotes: [{
      user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
      },
      votedAt: {
        type: Date,
        default: Date.now
      }
    }],
    downvotes: [{
      user: {
        type: mongoose.Schema.ObjectId,
        ref: 'User',
        required: true
      },
      votedAt: {
        type: Date,
        default: Date.now
      }
    }]
  },
  // Reply count for sorting
  replyCount: {
    type: Number,
    default: 0
  },
  // View count
  viewCount: {
    type: Number,
    default: 0
  },
  // Last updated for sorting
  lastUpdated: {
    type: Date,
    default: Date.now
  },
  aiSuggestions: [{
    type: String,
    confidence: Number,
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  escalated: {
    type: Boolean,
    default: false
  },
  escalatedAt: Date,
  firstResponseAt: Date,
  lastActivity: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
ticketSchema.index({ ticketNumber: 1 }, { unique: true });
ticketSchema.index({ customer: 1 });
ticketSchema.index({ business: 1 });
ticketSchema.index({ assignedTo: 1 });
ticketSchema.index({ status: 1 });
ticketSchema.index({ priority: 1 });
ticketSchema.index({ category: 1 });
ticketSchema.index({ createdAt: -1 });
ticketSchema.index({ lastActivity: -1 });

// Compound indexes
ticketSchema.index({ status: 1, priority: 1 });
ticketSchema.index({ assignedTo: 1, status: 1 });
ticketSchema.index({ business: 1, status: 1 });
ticketSchema.index({ customer: 1, status: 1 });

// Generate unique ticket number
ticketSchema.pre('save', async function(next) {
  if (!this.isNew) return next();
  
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  
  const todayPrefix = `QD-${year}${month}${day}`;
  
  // Find the highest ticket number for today
  const lastTicket = await this.constructor
    .findOne({ ticketNumber: new RegExp(`^${todayPrefix}`) })
    .sort({ ticketNumber: -1 });
  
  let sequence = 1;
  if (lastTicket) {
    const lastSequence = parseInt(lastTicket.ticketNumber.split('-')[3]) || 0;
    sequence = lastSequence + 1;
  }
  
  this.ticketNumber = `${todayPrefix}-${String(sequence).padStart(4, '0')}`;
  next();
});

// Update lastActivity on save
ticketSchema.pre('save', function(next) {
  this.lastActivity = new Date();
  next();
});

// Virtual for response time
ticketSchema.virtual('responseTime').get(function() {
  if (!this.firstResponseAt) return null;
  return Math.round((this.firstResponseAt - this.createdAt) / (1000 * 60)); // in minutes
});

// Virtual for time since creation
ticketSchema.virtual('age').get(function() {
  return Math.round((Date.now() - this.createdAt) / (1000 * 60 * 60 * 24)); // in days
});

// Virtual for upvote count
ticketSchema.virtual('upvoteCount').get(function() {
  return this.votes?.upvotes?.length || 0;
});

// Virtual for downvote count
ticketSchema.virtual('downvoteCount').get(function() {
  return this.votes?.downvotes?.length || 0;
});

// Virtual for net votes
ticketSchema.virtual('netVotes').get(function() {
  return (this.votes?.upvotes?.length || 0) - (this.votes?.downvotes?.length || 0);
});

// Virtual for message count
ticketSchema.virtual('messageCount').get(function() {
  return this.messages?.length || 0;
});

// Populate references
ticketSchema.pre(/^find/, function(next) {
  this.populate({
    path: 'customer',
    select: 'name email userType avatar createdAt'
  }).populate({
    path: 'business',
    select: 'name email businessName userType'
  }).populate({
    path: 'assignedTo',
    select: 'name email userType'
  }).populate({
    path: 'messages.sender',
    select: 'name email userType'
  });
  next();
});

const Ticket = mongoose.model('Ticket', ticketSchema);
export default Ticket;
