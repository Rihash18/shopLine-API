import { randomUUID } from 'node:crypto'

export const requestID = (req, res, next) => {
    req.id = req.get('X-Request-Id') || randomUUID();
    res.set('X-Request-Id', req.id);
    next();
}

