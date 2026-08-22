const db = require('../models/db');

// Simple JWT / Token Auth Middleware for demo & production compatibility
function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    req.user = null;
    return next();
  }

  const token = authHeader.replace('Bearer ', '').trim();
  const user = db.findOne('users', u => u.id === token || u.email === token);
  if (user) {
    req.user = user;
  } else {
    req.user = null;
  }
  next();
}

function requireAuth(req, res, next) {
  if (!req.user) {
    return res.status(401).json({ success: false, error: 'Authentication required. Please login.' });
  }
  next();
}

function requireRole(...roles) {
  return (req, res, next) => {
    if (!req.user) {
      return res.status(401).json({ success: false, error: 'Authentication required.' });
    }
    if (!roles.includes(req.user.role)) {
      return res.status(403).json({ 
        success: false, 
        error: `Forbidden: Role '${req.user.role}' is not authorized to access this resource.` 
      });
    }
    next();
  };
}

module.exports = { authenticate, requireAuth, requireRole };
