const validateJsonMiddleware = (err, req, res, next) => {
  // This middleware ONLY handles JSON parse errors
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({
      success: false,
      error: "Invalid JSON payload",
      message: "Request body contains malformed JSON",
    });
  }

  next(err);
};

export default validateJsonMiddleware;
