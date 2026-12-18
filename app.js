
import express from "express";
import cors from "cors";
import classifyRoutes from "./routes/classifyRoutes.js";
import ai from "./config/ai.js";

const app = express();

// Middleware
app.use(cors({ origin: ai.corsOrigin }));
app.use(express.json({ limit: "10kb" }));

// Welcome route
app.get("/", (req, res) => {
    res.status(200).json({
        success: true,
        message: "Welcome to TextSphere API"
    });
});

// Health check
app.get("/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "TextSphere API is running",
        status: "ok"
    });
});

// Classification routes
app.use("/api/classify", classifyRoutes);

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        error: "Route not found."
    });
});

// Central error handler
app.use((err, req, res, next) => {
    const status = err.status || err.statusCode || 500;

    if (status >= 500 && !err.expose) {
        console.error(err);
    }

    const message = err.expose
        ? err.message
        : "Internal server error.";

    res.status(status).json({
        success: false,
        error: message
    });
});

export default app;
