#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

const CONFIG_FILE = "metaos.json";

// Helper: Read metaos.json config
function readConfig(root) {
  const cfgPath = path.join(root, CONFIG_FILE);
  if (!fs.existsSync(cfgPath)) {
    console.log("❌ No metaos.json found. Run: metaos init");
    process.exit(1);
  }
  return JSON.parse(fs.readFileSync(cfgPath, "utf-8"));
}

// Helper: HTTP POST with JSON
function httpPostJson(url, data) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const http = require(u.protocol === "https:" ? "https" : "http");

    const req = http.request(
      {
        method: "POST",
        hostname: u.hostname,
        port: u.port,
        path: u.pathname + u.search,
        headers: { "Content-Type": "application/json" }
      },
      (res) => {
        let body = "";
        res.on("data", (c) => (body += c));
        res.on("end", () => {
          try {
            resolve({ status: res.statusCode, json: JSON.parse(body || "{}") });
          } catch {
            resolve({ status: res.statusCode, json: { raw: body } });
          }
        });
      }
    );

    req.on("error", reject);
    req.write(JSON.stringify(data));
    req.end();
  });
}

// Backend Tools - Real API calls
function backendTools(root, agentId = "com.metaoslabs.agent.local") {
  const cfg = readConfig(root);
  const base = cfg.backendUrl || "http://localhost:4000";

  return {
    storage: {
      async write({ path: p, content }) {
        const payload = {
          agent_id: agentId,
          capability: "storage.write",
          tool: "storage.write",
          args: { path: p, content }
        };

        const res = await httpPostJson(`${base}/v1/tools/call`, payload);
        if (res.status >= 400 || res.json.status === "error") {
          throw new Error(res.json.error || `Tool call failed (${res.status})`);
        }
        return res.json.result;
      }
    }
  };
}

// Command: metaos init
function cmdInit(root) {
  const cfgPath = path.join(root, CONFIG_FILE);
  if (fs.existsSync(cfgPath)) {
    console.log("⚠️  metaos.json already exists");
    return;
  }

  const config = {
    backendUrl: "http://localhost:4000",
    agents: []
  };

  fs.writeFileSync(cfgPath, JSON.stringify(config, null, 2));
  console.log("✅ Created metaos.json");
}

// Command: metaos agent run <name> --intent <action> <...args>
async function cmdAgentRun(root, args) {
  const [name, ...rest] = args;
  if (!name) {
    console.log("Usage: metaos agent run <name> --intent <action> <...args>");
    return;
  }

  // Parse intent and arguments
  const intentIdx = rest.indexOf("--intent");
  if (intentIdx === -1) {
    console.log("Missing --intent flag");
    return;
  }

  const action = rest[intentIdx + 1];
  const actionArgs = rest.slice(intentIdx + 2);

  console.log(`\n🤖 Running agent: ${name}`);
  console.log(`📝 Intent: ${action}`);
  console.log(`📦 Args: ${actionArgs.join(" ")}\n`);

  const tools = backendTools(root, `com.metaoslabs.agent.${name}`);

  try {
    // Handle different intents
    if (action === "notes.write") {
      const content = actionArgs.join(" ");
      const result = await tools.storage.write({
        path: `metaos://notes/${name}/note.txt`,
        content
      });

      console.log("┌─────────────────────────────────────┐");
      console.log("│  ✅ Saved to notes                  │");
      console.log(`│  📁 Path: ${result.path.substring(0, 20)}...`);
      console.log(`│  📊 Size: ${result.bytes} bytes              │`);
      console.log("└─────────────────────────────────────┘\n");
    } else {
      console.log(`❌ Unknown intent: ${action}`);
    }
  } catch (error) {
    console.log(`\n❌ Error: ${error.message}\n`);
  }
}

// Main CLI
async function main() {
  const args = process.argv.slice(2);
  const root = process.cwd();

  if (args.length === 0) {
    console.log(`
METAOS CLI v1.0.0

Usage:
  metaos init                         Initialize metaos.json
  metaos agent run <name> --intent <action> <args>

Examples:
  metaos init
  metaos agent run travel --intent notes.write "Trip to Paris"
  metaos agent run assistant --intent notes.write "Meeting notes"
    `);
    return;
  }

  const cmd = args[0];

  switch (cmd) {
    case "init":
      cmdInit(root);
      break;

    case "agent":
      if (args[1] === "run") {
        await cmdAgentRun(root, args.slice(2));
      } else {
        console.log("Unknown agent command");
      }
      break;

    default:
      console.log(`Unknown command: ${cmd}`);
  }
}

main().catch((err) => {
  console.error("Fatal error:", err);
  process.exit(1);
});
