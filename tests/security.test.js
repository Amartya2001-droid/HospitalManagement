import { spawn, spawnSync } from "node:child_process";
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

test("production refuses startup before loading application or external configuration", () => {
  const result = spawnSync(process.execPath, [new URL("../server.js", import.meta.url).pathname], {
    env: { NODE_ENV: "production" },
    encoding: "utf8",
  });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /production patient processing is unavailable/);
});

test("actual startup exposes health only on loopback and no session cookies", async t => {
  const child = spawn(process.execPath, [new URL("../server.js", import.meta.url).pathname], {
    env: { NODE_ENV: "development", PORT: "0" },
    stdio: ["ignore", "pipe", "pipe"],
  });
  t.after(() => child.kill());
  const port = await new Promise((resolve, reject) => {
    const timeout = setTimeout(() => reject(new Error("Prototype startup timed out")), 5000);
    let output = "";
    child.once("error", reject);
    child.once("exit", () => reject(new Error("Prototype exited before startup")));
    child.stdout.on("data", data => {
      output += data;
      const match = output.match(/loopback port (\d+)/);
      if (match) { clearTimeout(timeout); resolve(Number(match[1])); }
    });
  });
  const response = await fetch(`http://127.0.0.1:${port}/health`);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get("cache-control"), "no-store");
  assert.equal(response.headers.get("x-content-type-options"), "nosniff");
  assert.equal(response.headers.get("set-cookie"), null);
});
