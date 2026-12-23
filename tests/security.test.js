import test from "node:test";
import assert from "node:assert/strict";
import app from "../app.js";

test("prototype accepts no medical uploads or patient records", async t => {
  const server = app.listen(0,"127.0.0.1");
  t.after(() => server.close());
  await new Promise(resolve => server.once("listening", resolve));
  const base = "http://127.0.0.1:" + server.address().port;
  const health = await fetch(base + "/health");
  assert.equal(health.status, 200);
  assert.equal((await health.json()).patientProcessing, false);
  const data = new FormData();
  data.append("file", new Blob(["synthetic"], {type:"text/plain"}), "sample.txt");
  assert.equal((await fetch(base + "/upload", {method:"POST",body:data})).status,503);
  assert.equal((await fetch(base + "/patients")).status,503);
});
