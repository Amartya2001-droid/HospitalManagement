import express from "express";

const app = express();
app.disable("x-powered-by");
app.use((_req, res, next) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");
  next();
});

// This is an incomplete prototype. No patient routes, cookies, file or body parsers.
app.get("/health", (_req, res) => res.json({ status: "prototype", patientProcessing: false }));
app.use((_req, res) => res.status(503).json({ error: "Patient processing is not enabled" }));

export default app;
