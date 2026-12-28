# Contributing

This repository lists KageLogic's remote MCP servers: JSON listings, client configs, docs, and examples. The servers themselves are closed-source and run on KageLogic infrastructure, so this repo does not accept code contributions.

## What helps

- Open an issue for a bug (include the client you use, the server slug, and the `request_id` from an error response).
- Open an issue to request a feature or a new client config.
- Open an issue for credit, pricing, or account questions.

## What we do not accept

- Pull requests that change server behavior, pricing, or credentials.
- Comments that include API keys, tokens, or other secrets. Never post a key in an issue. If you need to share diagnostic output, remove the `Authorization` header first.

## Regenerating this repo

The listing files and client configs are generated from the private monorepo. Edits here are overwritten on the next sync. Report problems through issues instead of editing files.
