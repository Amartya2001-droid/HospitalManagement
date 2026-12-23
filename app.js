import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

const app = express();
app.disable("x-powered-by");
const allowedOrigins = [process.env.FRONTEND_URL, process.env.DASHBOARD_URL].filter(Boolean);
app.use(cors({ origin: allowedOrigins, methods: ["GET"], credentials: true }));
app.use(cookieParser());
app.use(express.json({ limit: "16kb" }));
app.use(express.urlencoded({ extended: false, limit: "16kb" }));

// This is an incomplete prototype. Do not accept patient files or data.
// Enable authenticated, authorization-scoped routes only after privacy review.
app.get("/health", (_req, res) => res.json({ status: "prototype", patientProcessing: false }));
app.use((_req, res) => res.status(503).json({ error: "Patient processing is not enabled" }));

export default app;
