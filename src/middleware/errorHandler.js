import { AppError, notFound } from "../errors.js";

export const notFoundHandler = (req, _res, next) => {
  next(notFound(`Route ${req.method} ${req.path}`));
};

export const errorHandler = (err, req, res, next) => {
  // elegate to express error handling middleware
  if (res.headersSent) {
    next(err);
  }

  const statusCode =
    err instanceof AppError ? err.status : (err.statusCode ?? 500);

  if (statusCode >= 500) {
    // log it (dont send server error internals as response)
    console.log(
      JSON.stringify({
        id: req.id,
        message: err.message,
        stack: err.stack,
      }),
    );
  }

  res
    .status(statusCode)
    .type("application/problem+json")
    .send(
      JSON.stringify({
        type: err.type,
        status: statusCode,
        title: err.title,
        ...(err.detail && { detail: err.detail }),
        instance: err.instance || req.originalUrl,
        ...(err.extra && { extra: err.extra }),
      }),
    );
};
