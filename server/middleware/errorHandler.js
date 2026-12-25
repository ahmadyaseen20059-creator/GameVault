// Turns errors into a clear JSON response with the correct status code
export default function errorHandler(err, req, res, next) {
  if (res.headersSent) {
    return next(err);
  }

  if (err.type === "entity.parse.failed") {
    return res.status(400).json({ message: "Invalid JSON in request body" });
  }

  if (err.name === "ValidationError") {
    const message = Object.values(err.errors)
      .map((error) =>
        error.name === "CastError" ? `Invalid value for ${error.path}` : error.message
      )
      .join(". ");

    return res.status(400).json({ message });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ message: "Invalid game ID" });
  }

  console.error(err);
  res.status(err.status || 500).json({
    message: err.status && err.status < 500 ? err.message : "Internal server error"
  });
}
