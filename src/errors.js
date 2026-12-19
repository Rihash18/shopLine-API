export class AppError extends Error {
  constructor(type = "about:blank", status, title, detail, extra = {}) {
    super(detail || title);
    Object.assign(this, { type, status, title, detail, extra });
  }
}

export const notFound = (what = "Resource") =>
  new AppError(404, `${what} not found`);

export const badRequest = (msg, details) => new AppError(400, msg, details);
