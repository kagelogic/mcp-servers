# Client configs

Ready-to-paste files below include all published servers. Replace `YOUR_KAGELOGIC_API_KEY` with your key from https://kagelogic.com.

## Ready-to-paste files
- **Claude Code** - `configs/claude-code.json`
- **VS Code / GitHub Copilot** - `configs/vscode.json`
- **Cline** - `configs/cline.json`
- **Zed** - `configs/zed.json`
- **Gemini CLI** - `configs/gemini-cli.json`
- **OpenClaw** - `configs/openclaw.json`
- **Hermes Agent** - `configs/hermes.yaml`

## Setup steps for other clients
### Cursor
Cursor `.cursor/mcp.json`: `{ "mcpServers": { "<slug>": { "url": "...", "headers": { "Authorization": "Bearer YOUR_KAGELOGIC_API_KEY" } } } }` (verify current Cursor docs).

### Windsurf
Windsurf `mcp_config.json` under `mcpServers`; add a remote entry with the server URL and the Authorization header (verify current Windsurf docs).

### OpenAI Codex CLI
Codex `~/.codex/config.toml`: `[mcp_servers.<slug>]` with the remote URL and Authorization header (verify current Codex docs).

### opencode
opencode MCP config: add a remote server with the URL and Authorization header (verify current opencode docs).

### Google Antigravity
Antigravity MCP settings: add a remote server with the URL and Authorization header (verify current Antigravity docs).

### Continue
Continue `config.json` under `mcpServers`: remote server URL plus Authorization header (verify current Continue docs).

### JetBrains AI Assistant
JetBrains AI Assistant MCP servers: add a remote server with the URL and Authorization header (verify current JetBrains docs).

### Claude Desktop (remote)
Claude Desktop: add a custom connector with the server URL, then authenticate (API key header or OAuth). UI-based; no JSON file.

### ChatGPT (custom app/connector)
ChatGPT: add a custom connector/app with the server URL and auth. UI-based; verify current OpenAI connector docs.

### Raycast
Raycast: install the MCP server with its URL and Authorization header (verify current Raycast docs).

### Open WebUI / LibreChat (self-host)
Self-hosted UI: add a remote MCP server with the URL and Authorization header in the app's MCP settings.
