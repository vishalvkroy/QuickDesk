import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import crypto from 'crypto';
import sendEmail from '../utils/email.js';
import { roles } from '../models/User.js';

const signToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN
  });
};

const createSendToken = (user, statusCode, res) => {
  const token = signToken(user._id);
  
  // Remove password from output
  user.password = undefined;
  
  res.status(statusCode).json({
    status: 'success',
    token,
    data: {
      user
    }
  });
};

export const signup = async (req, res, next) => {
  try {
    console.log('Signup request received:', req.body);
    const { name, email, password, userType, businessName, businessType, position, phoneNumber } = req.body;
    
    // Check if email is already taken
    if (await User.isEmailTaken(email)) {
      return res.status(400).json({
        status: 'fail',
        message: 'Email already in use'
      });
    }

    // Prepare user data based on user type
    const userData = {
      name: name || businessName,
      email,
      password,
      userType: userType || 'customer',
      roles: req.body.roles || ['user']
    };

    // Add business-specific fields if user type is business
    if (userType === 'business') {
      userData.businessName = businessName;
      userData.businessType = businessType;
      userData.position = position;
      userData.phoneNumber = phoneNumber;
      userData.roles = ['user', 'agent'];
    }

    const newUser = await User.create(userData);

    // Generate email verification token
    const verificationToken = newUser.createEmailVerificationToken();
    await newUser.save({ validateBeforeSave: false });

    // Send verification email (disabled for testing)
    try {
      const verificationUrl = `${req.protocol}://${req.get('host')}/api/auth/verify-email/${verificationToken}`;
      const message = `Please verify your email by clicking on this link: ${verificationUrl}`;

      await sendEmail({
        email: newUser.email,
        subject: 'Your email verification token (valid for 24 hours)',
        message
      });
    } catch (emailError) {
      console.log('Email sending failed, but registration continues:', emailError.message);
    }

    createSendToken(newUser, 201, res);
  } catch (err) {
    console.error('Signup error:', err);
    if (err.code === 11000) {
      return res.status(400).json({
        status: 'fail',
        message: 'Email already in use'
      });
    }
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({
        status: 'fail',
        message: 'Validation Error',
        errors: errors
      });
    }
    return res.status(500).json({
      status: 'error',
      message: 'Internal server error during signup'
    });
  }
};

export const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;

    // 1) Check if email and password exist
    if (!email || !password) {
      return res.status(400).json({
        status: 'fail',
        message: 'Please provide email and password'
      });
    }

    // 2) Check if user exists && password is correct
    const user = await User.findOne({ email }, null, { bypassActiveFilter: true }).select('+password +loginAttempts +lockUntil +active');

    if (!user || !(await user.correctPassword(password, user.password))) {
      return res.status(401).json({
        status: 'fail',
        message: 'Incorrect email or password'
      });
    }

    // 3) If everything ok, send token to client
    user.lastLogin = Date.now();
    await user.save();

    createSendToken(user, 200, res);
  } catch (err) {
    next(err);
  }
};

export const resetPassword = async (req, res, next) => {
  try {
    const hashedToken = crypto
      .createHash('sha256')
      .update(req.params.token)
      .digest('hex');

    const user = await User.findOne({
      passwordResetToken: hashedToken,
      passwordResetExpires: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({
        status: 'fail',
        message: 'Token is invalid or has expired'
      });
    }

    user.password = req.body.password;
    user.passwordResetToken = undefined;
    user.passwordResetExpires = undefined;
    await user.save();

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: process.env.JWT_EXPIRES_IN
    });

    res.status(200).json({
      status: 'success',
      token
    });
  } catch (err) {
    next(err);
  }
};

export const forgotPassword = async (req, res, next) => {
  try {
    // 1) Get user based on POSTed email
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
      return res.status(404).json({
        status: 'fail',
        message: 'There is no user with email address.'
      });
    }

    // 2) Generate the random reset token
    const resetToken = user.createPasswordResetToken();
    await user.save({ validateBeforeSave: false });

    // 3) Send it to user's email
    try {
      const resetURL = `${req.protocol}://${req.get('host')}/api/auth/reset-password/${resetToken}`;
      const message = `Forgot your password? Submit a PATCH request with your new password to: ${resetURL}.\nIf you didn't forget your password, please ignore this email!`;

      await sendEmail({
        email: user.email,
        subject: 'Your password reset token (valid for 10 min)',
        message
      });

      res.status(200).json({
        status: 'success',
        message: 'Token sent to email!'
      });
    } catch (err) {
      user.passwordResetToken = undefined;
      user.passwordResetExpires = undefined;
      await user.save({ validateBeforeSave: false });

      return res.status(500).json({
        status: 'error',
        message: 'There was an error sending the email. Try again later.'
      });
    }
  } catch (err) {
    next(err);
  }
};

export const protect = async (req, res, next) => {
  try {
    // 1) Getting token and check if it's there
    let token;
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        status: 'fail',
        message: 'You are not logged in! Please log in to get access.'
      });
    }

    // 2) Verification token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // 3) Check if user still exists
    const currentUser = await User.findById(decoded.id);
    if (!currentUser) {
      return res.status(401).json({
        status: 'fail',
        message: 'The user belonging to this token does no longer exist.'
      });
    }

    // Grant access to protected route
    req.user = currentUser;
    next();
  } catch (err) {
    return res.status(401).json({
      status: 'fail',
      message: 'Invalid token. Please log in again!'
    });
  }
};

export const googleLogin = async (req, res, next) => {
  try {
    const { googleId, email, name, picture } = req.body;

    // Check if user exists
    let user = await User.findOne({ email }, null, { bypassActiveFilter: true }).select('+active');

    if (user) {
      // Update user's Google info if they don't have it
      if (!user.googleId) {
        user.googleId = googleId;
        user.avatar = picture;
        await user.save();
      }
    } else {
      // Create new user with Google info
      user = await User.create({
        name,
        email,
        googleId,
        avatar: picture,
        emailVerified: true, // Google accounts are pre-verified
        password: Math.random().toString(36).slice(-8) // Random password for Google users
      });
    }

    // Update last login
    user.lastLogin = Date.now();
    await user.save();

    createSendToken(user, 200, res);
  } catch (err) {
    next(err);
  }
};

export const restrictTo = (...roles) => {
  return (req, res, next) => {
    // Check if user has any of the required roles
    const hasRequiredRole = roles.some(role => req.user.hasRole(role));
    
    if (!hasRequiredRole) {
      return res.status(403).json({
        status: 'fail',
        message: 'You do not have permission to perform this action'
      });
    }
    
    next();
  };
};

export const requirePermission = (permission) => {
  return (req, res, next) => {
    if (!req.user.hasPermission(permission)) {
      return res.status(403).json({
        status: 'fail',
        message: `You do not have permission: ${permission}`
      });
    }
    
    next();
  };
};

export const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    
    res.status(200).json({
      status: 'success',
      data: {
        user
      }
    });
  } catch (err) {
    next(err);
  }
};
