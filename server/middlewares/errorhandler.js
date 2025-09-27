const errorHandler = (err, req, res, next) => {
  const statusCode = res.statusCode === 200 ? 500 : res.statusCode;

  // Log full error with timestamp for backend debugging
  console.error(`\n💥 [${new Date().toISOString()}] Error occurred:`);
  console.error(err);

  // Send detailed error response to client
  res.status(statusCode).json({
    status: "error",
    statusCode,
    message: err.message || "Something went wrong",
    stack: err.stack || null,
    originalError: { ...err }, // include original error object properties
    path: req.originalUrl,
    method: req.method,
    timestamp: new Date().toISOString(),
  });
};

module.exports = errorHandler;
