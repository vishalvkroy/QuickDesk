import mongoose from 'mongoose';
import validator from 'validator';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';

const roles = ['user', 'admin', 'agent', 'customer', 'support_agent', 'end_user'];
const userTypes = ['business', 'customer'];
const permissions = {
  'admin': ['manage_users', 'manage_categories', 'manage_tickets', 'view_analytics', 'system_settings'],
  'support_agent': ['view_tickets', 'assign_tickets', 'update_tickets', 'reply_tickets'],
  'end_user': ['create_tickets', 'view_own_tickets', 'reply_own_tickets'],
  'user': ['create_tickets', 'view_own_tickets', 'reply_own_tickets']
};

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Please provide a name'],
    trim: true,
    maxlength: [50, 'Name cannot be longer than 50 characters']
  },
  email: {
    type: String,
    required: [true, 'Please provide an email'],
    unique: true,
    lowercase: true,
    validate: [validator.isEmail, 'Please provide a valid email']
  },
  password: {
    type: String,
    required: [true, 'Please provide a password'],
    minlength: 8,
    select: false
  },
  userType: {
    type: String,
    enum: userTypes,
    required: [true, 'Please specify user type'],
    default: 'customer'
  },
  roles: {
    type: [String],
    enum: roles,
    default: ['user']
  },
  // Business-specific fields
  businessName: {
    type: String,
    required: function() { return this.userType === 'business'; },
    trim: true,
    maxlength: [100, 'Business name cannot be longer than 100 characters']
  },
  businessType: {
    type: String,
    required: function() { return this.userType === 'business'; },
    trim: true
  },
  position: {
    type: String,
    required: function() { return this.userType === 'business'; },
    trim: true
  },
  phoneNumber: {
    type: String,
    required: function() { return this.userType === 'business'; },
    trim: true
  },
  // Customer-specific fields
  avatar: {
    type: String,
    default: null
  },
  preferences: {
    notifications: {
      email: { type: Boolean, default: true },
      sms: { type: Boolean, default: false },
      push: { type: Boolean, default: true }
    },
    language: { type: String, default: 'en' },
    timezone: { type: String, default: 'UTC' }
  },
  active: {
    type: Boolean,
    default: true,
    select: false
  },
  passwordResetToken: String,
  passwordResetExpires: Date,
  emailVerificationToken: String,
  emailVerified: {
    type: Boolean,
    default: false
  },
  lastLogin: Date,
  loginAttempts: {
    type: Number,
    default: 0
  },
  lockUntil: Number
}, {
  timestamps: true,
  toJSON: { virtuals: true },
  toObject: { virtuals: true }
});

// Indexes
userSchema.index({ email: 1 }, { unique: true });
userSchema.index({ userType: 1 });
userSchema.index({ businessName: 1 });
userSchema.index({ createdAt: -1 });

// Document middleware
userSchema.pre('save', async function(next) {
  if (!this.isModified('password')) return next();
  
  try {
    this.password = await bcrypt.hash(this.password, 12);
    next();
  } catch (err) {
    next(err);
  }
});

// Query middleware - Only apply to find operations, not findOne for login
userSchema.pre(/^find/, function(next) {
  // Don't apply active filter during authentication
  if (this.getOptions().bypassActiveFilter) {
    return next();
  }
  this.find({ active: { $ne: false } });
  next();
});

// Instance methods
userSchema.methods.correctPassword = async function(candidatePassword, userPassword) {
  return await bcrypt.compare(candidatePassword, userPassword);
};

userSchema.methods.createPasswordResetToken = function() {
  const resetToken = crypto.randomBytes(32).toString('hex');
  this.passwordResetToken = crypto
    .createHash('sha256')
    .update(resetToken)
    .digest('hex');
  this.passwordResetExpires = Date.now() + 10 * 60 * 1000; // 10 minutes
  return resetToken;
};

userSchema.methods.createEmailVerificationToken = function() {
  const verificationToken = crypto.randomBytes(32).toString('hex');
  this.emailVerificationToken = crypto
    .createHash('sha256')
    .update(verificationToken)
    .digest('hex');
  return verificationToken;
};

// Permission checking methods
userSchema.methods.hasPermission = function(permission) {
  for (const role of this.roles) {
    if (permissions[role] && permissions[role].includes(permission)) {
      return true;
    }
  }
  return false;
};

userSchema.methods.hasRole = function(role) {
  return this.roles.includes(role);
};

userSchema.methods.isAdmin = function() {
  return this.hasRole('admin');
};

userSchema.methods.isSupportAgent = function() {
  return this.hasRole('support_agent') || this.hasRole('agent');
};

userSchema.methods.isEndUser = function() {
  return this.hasRole('end_user') || this.hasRole('user');
};

// Static methods
userSchema.statics.isEmailTaken = async function(email, excludeUserId) {
  const user = await this.findOne({ email, _id: { $ne: excludeUserId } });
  return !!user;
};

const User = mongoose.model('User', userSchema);

export { roles, permissions };
export default User;
