const DEMO_TOKEN = "showcase-demo-token";

function logger(req, res, next) {
    console.log(`${req.method} ${req.originalUrl}`);
    next();
}

function requireAuth(req, res, next) {
    if (req.get("x-api-token") !== DEMO_TOKEN) {
        return res.status(401).json({ error: "A valid API token is required" });
    }

    next();
}

function notFound(req, res) {
    res.status(404).json({ error: "Route not found" });
}

function errorHandler(err, req, res, next) {
    if (res.headersSent) {
        return next(err);
    }

    const status = err.status || 500;
    const message = status >= 500 ? "Internal server error" : err.message;

    res.status(status).json({ error: message });
}

module.exports = { logger, requireAuth, notFound, errorHandler };