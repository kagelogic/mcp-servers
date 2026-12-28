// Test a KageLogic API key against a remote MCP server with a tools/list call.
// Usage: KAGELOGIC_API_KEY=... [SERVICE=football] node ./examples/quickstart.mjs
// Requires Node 22+ (global fetch).

const apiKey = process.env.KAGELOGIC_API_KEY;
if (!apiKey) {
  console.error("Set KAGELOGIC_API_KEY first.");
  process.exit(1);
}

const service = process.env.SERVICE ?? "football";
const url = `https://api.kagelogic.com/mcp/${service}`;

const res = await fetch(url, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${apiKey}`,
    "Content-Type": "application/json",
    Accept: "application/json, text/event-stream",
    "Mcp-Method": "tools/list",
  },
  body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: "tools/list", params: {} }),
});

console.log(`HTTP ${res.status}`);
const text = await res.text();
try {
  console.log(JSON.stringify(JSON.parse(text), null, 2));
} catch {
  console.log(text);
}

if (!res.ok) process.exit(1);
