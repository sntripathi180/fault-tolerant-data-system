const errorMiddleware = (err, req, res, next) => {
  console.error("❌ Error:", err);

  const statusCode = err.statusCode || 500;

  res.status(statusCode).json({
    success: false,
    error: err.name || "InternalServerError",
    message: err.message || "Something went wrong",
  });
};

export default errorMiddleware;
