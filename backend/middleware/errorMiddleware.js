// middleware/errorMiddleware.js
// Catches all errors and sends clean JSON error responses

// ── 404 Handler
// Called when no route matches the incoming request URL
const notFound = (req, res, next) => {
  const error = new Error(`Route not found: ${req.originalUrl}`);
  res.status(404);
  next(error); // Pass to the general error handler below
};

// ── General Error Handler ────────────────────────────────────────
// Called whenever next(error) is used in any route/controller
// Must have 4 parameters (err, req, res, next) — Express requirement
const errorHandler = (err, req, res, next) => {
  // Fix: Express sometimes sends 200 even for errors
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  res.status(statusCode).json({
    success: false,
    message: err.message,
    // Only show full error 
    stack: process.env.NODE_ENV === "production" ? null : err.stack,
  });
};

module.exports = { notFound, errorHandler };