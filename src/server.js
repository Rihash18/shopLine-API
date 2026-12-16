import { CreateApp } from "./app.js";
import { config } from "./config.js"

const server = CreateApp().listen(config.port, () => {
    console.log(`ShopLine API on ${config.port} ${config.env}`);
})

const shutdown = (signal) => {
    console.log(`${signal} shutting down...`);
    server.close(() => { process.exit(0);})
    setTimeout(() => process.exit(1), 10_000).unref();
}

process.on('SIGINT', () => shutdown('SIGINT'));
process.on('SIGTERM', () => shutdown('SIGTERM'));