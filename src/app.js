import express from "express";
import { requestID } from "./middleware/requestId.js";
import { requestLogger } from "./middleware/requestLogger.js";
import { productRouter } from "./routes/products.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import helmet from "helmet";


export function CreateApp(){
    const app = express();

    // helmet module to attach set of response headers to prevent some vulnerabilities
    app.use(helmet());

    // cross-cutting middleware
    app.use(express.json({limit : '100kb'}));
    app.use(requestID);
    app.use(requestLogger);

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
