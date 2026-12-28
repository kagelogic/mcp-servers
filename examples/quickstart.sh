#!/usr/bin/env sh
# Test a KageLogic API key against a remote MCP server with a tools/list call.
# Usage: KAGELOGIC_API_KEY=... [SERVICE=football] ./examples/quickstart.sh
set -eu

: "${KAGELOGIC_API_KEY:?set KAGELOGIC_API_KEY}"
SERVICE="${SERVICE:-football}"
URL="https://api.kagelogic.com/mcp/${SERVICE}"

curl -sS -X POST "$URL" \
  -H "Authorization: Bearer ${KAGELOGIC_API_KEY}" \
  -H "Content-Type: application/json" \
  -H "Accept: application/json, text/event-stream" \
  -H "Mcp-Method: tools/list" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
