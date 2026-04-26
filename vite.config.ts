// @lovable.dev/vite-tanstack-config already includes the framework plugins.
// Keep this file limited to project-specific Vite additions.
import { defineConfig } from "@lovable.dev/vite-tanstack-config";
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import type { Connect, Plugin } from "vite";

const localContentPath = resolve(process.cwd(), "landing-content.local.json");

function collectBody(request: Connect.IncomingMessage) {
  return new Promise<string>((resolveBody, reject) => {
    let body = "";
    request.setEncoding("utf8");
    request.on("data", (chunk) => {
      body += chunk;
    });
    request.on("end", () => resolveBody(body));
    request.on("error", reject);
  });
}

function landingContentDevApi(): Plugin {
  return {
    name: "landing-content-dev-api",
    configureServer(server) {
      server.middlewares.use("/api/landing-content", async (request, response) => {
        if (request.method === "GET") {
          try {
            const content = await readFile(localContentPath, "utf8");
            response.setHeader("Content-Type", "application/json; charset=utf-8");
            response.end(content);
          } catch {
            response.statusCode = 404;
            response.end("{}");
          }
          return;
        }

        if (request.method !== "PUT") {
          response.statusCode = 405;
          response.end("Method not allowed");
          return;
        }

        try {
          const body = await collectBody(request);
          JSON.parse(body);
          await mkdir(dirname(localContentPath), { recursive: true });
          await writeFile(localContentPath, body, "utf8");
          response.setHeader("Content-Type", "application/json; charset=utf-8");
          response.end(JSON.stringify({ ok: true }));
        } catch {
          response.statusCode = 400;
          response.end(JSON.stringify({ ok: false }));
        }
      });
    },
  };
}

export default defineConfig({
  vite: {
    plugins: [landingContentDevApi()],
  },
});
