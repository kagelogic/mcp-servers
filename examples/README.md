# Examples

Two small scripts test a key against the live MCP endpoint.

- `quickstart.sh` - curl. Set `KAGELOGIC_API_KEY`, optionally set `SERVICE` (default `football`).
- `quickstart.mjs` - Node 22. Same variables; prints the HTTP status and the JSON-RPC result.

Both call `tools/list`, which only lists tools and does not use data. Set your key in the environment; never paste it into a script or a file you commit.

```bash
KAGELOGIC_API_KEY=YOUR_KAGELOGIC_API_KEY ./examples/quickstart.sh
KAGELOGIC_API_KEY=YOUR_KAGELOGIC_API_KEY node ./examples/quickstart.mjs
```

Get a key at https://kagelogic.com and verify your email first.
