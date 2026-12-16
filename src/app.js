import express from "express";
import { requestID } from "./middleware/requestId.js";
import { requestLogger } from "./middleware/requestLogger.js";
import { productRouter } from "./routes/products.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";


export function CreateApp(){
    const app = express();
    app.disable('X-powered-by');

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
