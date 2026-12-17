import express from "express";
import { requestID } from "./middleware/requestId.js";
import { requestLogger } from "./middleware/requestLogger.js";
import { productRouter } from "./routes/products.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import { randomUUID } from 'node:crypto'
import helmet from "helmet";
import { pinoHttp } from "pino-http";


export function CreateApp(){
    const app = express();

    // helmet module to attach set of response headers to prevent some vulnerabilities
    app.use(helmet());

    // cross-cutting middleware
    app.use(express.json({limit : '100kb'}));
    app.use(pinoHttp({
        autoLogging : false,
        genReqId : (req, res) => {
            const id = req.headers['X-Request-Id'] || randomUUID();
            res.setHeader('X-Request-Id', id);
            return id;
        }
    }))

    // routes
    app.get('/health', (req, res) => res.status(200).json({
        status : 'ok',
        uptime : Math.floor(process.uptime()),
        timestamp : new Date().toISOString(),
    }));
    app.use('/products', productRouter);
    
    // fallbacks
    app.use(notFoundHandler);
    app.use(errorHandler);

    return app;
}
