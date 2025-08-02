import mongoose from 'mongoose';

const categorySchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Category name is required'],
    trim: true,
    unique: true,
    maxlength: [50, 'Category name cannot exceed 50 characters']
  },
  description: {
    type: String,
    maxlength: [200, 'Description cannot exceed 200 characters']
  },
  color: {
    type: String,
    default: '#6366f1',
    match: [/^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/, 'Please provide a valid hex color']
  },
  icon: {
    type: String,
    default: 'FiTag'
  },
  isActive: {
    type: Boolean,
    default: true
  },
  sortOrder: {
    type: Number,
    default: 0
  },
  createdBy: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true
  },
  // SLA settings for this category
  sla: {
    responseTime: {
      type: Number, // in minutes
      default: 240 // 4 hours
    },
    resolutionTime: {
      type: Number, // in minutes  
      default: 1440 // 24 hours
    }
  },
  // Category statistics
  stats: {
    totalTickets: {
      type: Number,
      default: 0
    },
    openTickets: {
      type: Number,
      default: 0
    },
    avgResolutionTime: {
      type: Number,
      default: 0
    }
  }
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
categorySchema.index({ name: 1 }, { unique: true });
categorySchema.index({ isActive: 1 });
categorySchema.index({ sortOrder: 1 });

// Virtual for ticket count
categorySchema.virtual('ticketCount', {
  ref: 'Ticket',
  localField: '_id',
  foreignField: 'categoryId',
  count: true
});

const Category = mongoose.model('Category', categorySchema);
export default Category;
