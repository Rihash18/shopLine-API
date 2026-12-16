export const requestLogger = (req, res, next) => {
    const start = process.hrtime.bigint();

    res.on('finish', ()=> {
        const end = process.hrtime.bigint();
        const duration_ms = Number(end - start) / 1e6; // ns -> ms 
        
        console.log(JSON.stringify({
            id : req.id,
            method : req.method,
            url : req.originalUrl,
            status : res.statusCode,
            ms : +duration_ms.toFixed(1),
        }));

    })

    next();
}