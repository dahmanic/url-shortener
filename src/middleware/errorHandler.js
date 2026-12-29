export function notFoundHandler(req, res) {
  res.status(404).json({
    error: {
      status: 404,
      message: "Not found",
    },
  });
}

export function errorHandler(error, req, res, next) {
  if (res.headersSent) {
    return next(error);
  }

  const status = error.status || 500;
  const message = status === 500 ? "Internal server error" : error.message;

  console.error(error);
  return res.status(status).json({
    error: {
      status,
      message,
    },
  });
}
