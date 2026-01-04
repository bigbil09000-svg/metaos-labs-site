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

// Helper: HTTP POST with auth headers
function httpPostJsonWithAuth(url, data, headers = {}) {
  return new Promise((resolve, reject) => {
    const u = new URL(url);
    const http = require(u.protocol === "https:" ? "https" : "http");

    const req = http.request(
      {
        method: "POST",
        hostname: u.hostname,
        port: u.port,
        path: u.pathname + u.search,
        headers: { ...headers }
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
  const base = cfg.backendUrl || "http://localhost:3001";
  const token = cfg.authToken; // JWT token from config

  async function callTool(capability, tool, args) {
    const payload = { agent_id: agentId, capability, tool, args };
    const headers = { "Content-Type": "application/json" };
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }
    const res = await httpPostJsonWithAuth(`${base}/v1/tools/call`, payload, headers);
    
    if (res.status >= 400 || res.json.status === "error") {
      throw new Error(res.json.error || `Tool call failed (${res.status})`);
    }
    
    if (res.json.status === "approval_required") {
      return { needsApproval: true, ...res.json };
    }
    
    return res.json.result;
  }

  return {
    storage: {
      async write({ path: p, content }) {
        return callTool("storage.write", "storage.write", { path: p, content });
      },
      async read({ path: p }) {
        return callTool("storage.read", "storage.read", { path: p });
      },
      async list({ path: p }) {
        return callTool("storage.list", "storage.list", { path: p });
      },
      async delete({ path: p }) {
        return callTool("storage.delete", "storage.delete", { path: p });
      },
      async search({ query, path: p }) {
        return callTool("storage.search", "storage.search", { query, path: p });
      }
    },
    web: {
      async search({ query, limit = 5 }) {
        return callTool("web.search", "web.search", { query, limit });
      },
      async fetch({ url }) {
        return callTool("web.fetch", "web.fetch", { url });
      },
      async screenshot({ url, width, height }) {
        return callTool("web.screenshot", "web.screenshot", { url, width, height });
      }
    },
    terminal: {
      async exec({ command }) {
        return callTool("terminal.exec", "terminal.exec", { command });
      }
    },
    process: {
      async start({ command, background = true }) {
        return callTool("process.s3001",
    authToken: null,
    agents: []
  };

  fs.writeFileSync(cfgPath, JSON.stringify(config, null, 2));
  console.log("✅ Created metaos.json");
  console.log("\n📝 Next steps:");
  console.log("  1. Add your JWT token to metaos.json:");
  console.log('     "authToken": "eyJhbGciOiJIUzI1NiI..."');
  console.log("  2. Get your token from: http://localhost:3000/logi
    email: {
      async send({ to, subject, body }) {
        return callTool("email.send", "email.send", { to, subject, body });
      }
    },
    calendar: {
      async createEvent({ title, start, end, description }) {
        return callTool("calendar.create_event", "calendar.create_event", { title, start, end, description });
      }
    },
    slack: {
      async sendMessage({ channel, message }) {
        return callTool("slack.send_message", "slack.send_message", { channel, message });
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
    } 
    else if (action === "notes.read") {
      const notePath = actionArgs[0] || `metaos://notes/${name}/note.txt`;
      const result = await tools.storage.read({ path: notePath });

      console.log("┌─────────────────────────────────────┐");
      console.log("│  📖 Note Content                    │");
      console.log("├─────────────────────────────────────┤");
      console.log(`│  ${result.content.substring(0, 33).padEnd(35)}│`);
      console.log(`│  📊 Size: ${result.bytes} bytes              │`);
      console.log("└─────────────────────────────────────┘\n");
    }
    else if (action === "notes.list") {
      const listPath = actionArgs[0] || `metaos://notes/${name}`;
      const result = await tools.storage.list({ path: listPath });

      console.log("┌─────────────────────────────────────┐");
      console.log("│  📂 Files                           │");
      console.log("├─────────────────────────────────────┤");
      result.items.forEach(item => {
        console.log(`│  📄 ${item.name.padEnd(29)} │`);
      });
      console.log("└─────────────────────────────────────┘\n");
    }
    else if (action === "search") {
      const query = actionArgs.join(" ");
      const result = await tools.storage.search({ query });

      console.log("┌─────────────────────────────────────┐");
      console.log(`│  🔍 Search: "${query.substring(0, 23)}"  │`);
      console.log("├─────────────────────────────────────┤");
      result.matches.forEach(match => {
        console.log(`│  📄 ${match.path.substring(15, 35).padEnd(20)} │`);
        console.log(`│     ${match.snippet.substring(0, 33).padEnd(35)}│`);
      });
      console.log("└─────────────────────────────────────┘\n");
    }
    else if (action === "web.search") {
      const query = actionArgs.join(" ");
      const result = await tools.web.search({ query, limit: 3 });

      console.log("┌─────────────────────────────────────┐");
      console.log(`│  🌐 Web Search: "${query.substring(0, 17)}"│`);
      console.log("├─────────────────────────────────────┤");
      result.results.forEach((r, i) => {
        console.log(`│  ${i + 1}. ${r.title.substring(0, 30).padEnd(32)}│`);
      });
      console.log("└─────────────────────────────────────┘\n");
    }
    else if (action === "web.fetch") {
      const url = actionArgs[0];
      const result = await tools.web.fetch({ url });

      console.log("┌─────────────────────────────────────┐");
      console.log("│  🌐 Fetched Page                    │");
      console.log("├─────────────────────────────────────┤");
      console.log(`│  📄 Title: ${result.title.substring(0, 23).padEnd(25)}│`);
      console.log(`│  🔗 ${url.substring(0, 33).padEnd(35)}│`);
      console.log(`│  ✅ Status: ${result.statusCode}                       │`);
      console.log("└─────────────────────────────────────┘\n");
    }
    else if (action === "terminal.exec") {
      const command = actionArgs.join(" ");
      const result = await tools.terminal.exec({ command });

      if (result.needsApproval) {
        console.log("┌─────────────────────────────────────┐");
        console.log("│  ⚠️  Approval Required              │");
        console.log("├─────────────────────────────────────┤");
        console.log(`│  ${result.message.substring(0, 35).padEnd(35)}│`);
        console.log(`│  Approval ID: ${result.approvalId.substring(0, 18).padEnd(18)}│`);
        console.log("└─────────────────────────────────────┘\n");
      } else {
        console.log("┌─────────────────────────────────────┐");
        console.log("│  ✅ Command Executed                │");
        console.log("└─────────────────────────────────────┘\n");
      }
    }
    else if (action === "calendar.event") {
      const title = actionArgs.join(" ");
      const start = new Date(Date.now() + 86400000).toISOString(); // Tomorrow
      const result = await tools.calendar.createEvent({ title, start });

      console.log("┌─────────────────────────────────────┐");
      console.log("│  📅 Event Created                   │");
      console.log("├─────────────────────────────────────┤");
      console.log(`│  ${title.substring(0, 35).padEnd(35)}│`);
      console.log(`│  🕐 ${new Date(result.start).toLocaleString().substring(0, 31).padEnd(33)}│`);
      console.log("└─────────────────────────────────────┘\n");
    }
    else if (action === "email.send") {
      const [to, ...rest] = actionArgs;
      const subject = rest.join(" ");
      const result = await tools.email.send({ to, subject, body: "Demo email body" });

      if (result.needsApproval) {
        console.log("┌─────────────────────────────────────┐");
        console.log("│  ⚠️  Email Approval Required        │");
        console.log("├─────────────────────────────────────┤");
        console.log(`│  To: ${to.substring(0, 31).padEnd(31)}│`);
        console.log(`│  ${subject.substring(0, 35).padEnd(35)}│`);
        console.log("└─────────────────────────────────────┘\n");
      }
    }
    else if (action === "slack.message") {
      const [channel, ...rest] = actionArgs;
      const message = rest.join(" ");
      const result = await tools.slack.sendMessage({ channel, message });

      console.log("┌─────────────────────────────────────┐");
      console.log("│  💬 Slack Message Sent              │");
      console.log("├─────────────────────────────────────┤");
      console.log(`│  Channel: ${channel.padEnd(27)}│`);
      console.log(`│  Message ID: ${result.messageId.substring(0, 21).padEnd(21)}│`);
      console.log("└─────────────────────────────────────┘\n");
    }
    else {
      console.log(`❌ Unknown intent: ${action}\n`);
      console.log("Available intents:");
      console.log("  notes.write <text>        - Save note");
      console.log("  notes.read [path]         - Read note");
      console.log("  notes.list [path]         - List notes");
      console.log("  search <query>            - Search notes");
      console.log("  web.search <query>        - Search web");
      console.log("  web.fetch <url>           - Fetch webpage");
      console.log("  terminal.exec <cmd>       - Execute command (needs approval)");
      console.log("  calendar.event <title>    - Create calendar event");
      console.log("  email.send <to> <subject> - Send email (needs approval)");
      console.log("  slack.message <ch> <msg>  - Send Slack message\n");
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

Available Intents:
  Storage:
    notes.write <text>                Save a note
    notes.read [path]                 Read a note
    notes.list [path]                 List notes in directory
    search <query>                    Search across notes

  Web:
    web.search <query>                Search the internet
    web.fetch <url>                   Fetch webpage content

  System:
    terminal.exec <command>           Execute shell command (approval required)

  Integrations:
    calendar.event <title>            Create calendar event
    email.send <to> <subject>         Send email (approval required)
    slack.message <channel> <msg>     Send Slack message

Examples:
  metaos init
  metaos agent run travel --intent notes.write "Trip to Paris"
  metaos agent run research --intent web.search "quantum computing"
  metaos agent run assistant --intent calendar.event "Team meeting"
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
