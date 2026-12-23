import { config } from "dotenv";
config();
if (process.env.NODE_ENV === "production") {
  throw new Error("HospitalManagement is a prototype; production patient processing is unavailable");
}
const { default: app } = await import("./app.js");
const port = Number(process.env.PORT || 3000);
app.listen(port, "127.0.0.1", () => {
  console.log(`Prototype listening on loopback port ${port}`);
});
