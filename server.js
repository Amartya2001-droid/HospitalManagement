if (process.env.NODE_ENV?.trim().toLowerCase() === "production") {
  throw new Error("HospitalManagement is a prototype; production patient processing is unavailable");
}
// Only local configuration is supported. The prototype never reads dotenv or provider credentials.
const { default: app } = await import("./app.js");
const port = Number(process.env.PORT ?? 3000);
if (!Number.isInteger(port) || port < 0 || port > 65535) throw new Error("Invalid PORT");
const server = app.listen(port, "127.0.0.1", () => {
  console.log(`Prototype listening on loopback port ${server.address().port}`);
});
