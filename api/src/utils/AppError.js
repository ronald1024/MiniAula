export class AppError extends Error {
  constructor(status, code, message, details = null) {
    super(message);
    this.name = 'AppError';
    this.status = status;
    this.code = code;
    this.details = details;
  }

  static badRequest(code, message, details = null) {
    return new AppError(400, code, message, details);
  }

  static unauthorized(code, message) {
    return new AppError(401, code, message);
  }

  static forbidden(code, message, details = null) {
    return new AppError(403, code, message, details);
  }

  static notFound(code, message) {
    return new AppError(404, code, message);
  }

  static conflict(code, message) {
    return new AppError(409, code, message);
  }

  static unprocessable(code, message, details = null) {
    return new AppError(422, code, message, details);
  }

  static tooManyRequests(code, message) {
    return new AppError(429, code, message);
  }
}
