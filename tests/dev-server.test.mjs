import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import net from "node:net";
import path from "node:path";
import { after, before, test } from "node:test";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
let serverProcess;
let baseUrl;

before(async () => {
  const portProbe = net.createServer();
  portProbe.listen(0, "127.0.0.1");
  await once(portProbe, "listening");
  const { port } = portProbe.address();
  await new Promise((resolve, reject) => portProbe.close((error) => error ? reject(error) : resolve()));

  serverProcess = spawn(process.execPath, ["scripts/dev-server.mjs"], {
    cwd: root,
    env: { ...process.env, PORT: String(port) },
    stdio: ["ignore", "pipe", "pipe"]
  });
  baseUrl = `http://127.0.0.1:${port}`;

  await new Promise((resolve, reject) => {
    let output = "";
    const timeout = setTimeout(() => reject(new Error(`Dev server did not start. Output: ${output}`)), 5000);
    serverProcess.stdout.on("data", (chunk) => {
      output += chunk;
      if (output.includes("Portfolio running at")) {
        clearTimeout(timeout);
        resolve();
      }
    });
    serverProcess.once("error", (error) => {
      clearTimeout(timeout);
      reject(error);
    });
    serverProcess.once("exit", (code) => {
      clearTimeout(timeout);
      reject(new Error(`Dev server exited with code ${code}. Output: ${output}`));
    });
  });
});

after(() => {
  serverProcess?.kill();
});

test("serves the portfolio entry point and its public assets", async () => {
  const page = await fetch(baseUrl);
  assert.equal(page.status, 200);
  assert.match(page.headers.get("content-type"), /text\/html/);
  assert.match(await page.text(), /Himanshu Koirala/);

  const image = await fetch(`${baseUrl}/assets/himanshu-headshot.jpg`);
  assert.equal(image.status, 200);
  assert.match(image.headers.get("content-type"), /image\/jpeg/);
});

test("does not expose project documentation through the dev server", async () => {
  for (const file of ["README.md", "AGENT_HANDOFF.md", "package.json"]) {
    const response = await fetch(`${baseUrl}/${file}`);
    assert.equal(response.status, 404, `${file} should not be served`);
  }
});
