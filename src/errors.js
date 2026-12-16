export class AppError extends Error{
    constructor(status, message, details){
        super(message);
        this.status = status;
        this.details = details;
    }
}

export const notFound = (what = 'Resource') =>  new AppError(404, `${what} not found`);

export const badRequest = (msg, details) => new AppError(400, msg, details);
