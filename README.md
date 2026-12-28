# MCP servers for AI agents

Remote MCP servers that give your agent live sports, stock media, shipping, and data from one API key. 15 servers published to the official MCP Registry.

- **Start here:** get an API key at https://kagelogic.com, then paste the config from `configs/`.
- **Pricing:** free starter credits after email verification; paid credits never expire and are charged only when a request succeeds. See [pricing.md](pricing.md).
- **Docs:** every server also has an OpenAPI spec under `docs/<slug>/openapi.json`.

## What is MCP

Model Context Protocol (MCP) is the open standard AI clients use to call tools and data sources. These servers are remote: you point your client at a URL and pass a key, with no local install.

## Catalog

### Football API for live scores & stats

Football scores, fixtures, standings, squads and head-to-head stats, live for AI agents.

- **Best for:** live football scores, fixtures, standings and head-to-head
- **MCP endpoint:** `https://api.kagelogic.com/mcp/football`
- **Try it:** `Show live football scores for today's matches.`
- **Docs:** https://kagelogic.com/services/football

### NBA & basketball stats API

Basketball scores, fixtures, standings and match stats, live for AI agents.

- **Best for:** NBA and basketball box scores, standings and season stats
- **MCP endpoint:** `https://api.kagelogic.com/mcp/basketball`
- **Try it:** `Get tonight's NBA box scores by period.`
- **Docs:** https://kagelogic.com/services/basketball

### Tennis API (ATP/WTA/ITF)

Tennis scores, fixtures, standings and match stats, live for AI agents.

- **Best for:** ATP, WTA and ITF fixtures, form and head-to-head
- **MCP endpoint:** `https://api.kagelogic.com/mcp/tennis`
- **Try it:** `Show the head-to-head record for these two players this season.`
- **Docs:** https://kagelogic.com/services/tennis

### MLB stats API

Baseball scores, fixtures, standings and match stats, live for AI agents.

- **Best for:** MLB fixtures, standings, team form and season stats
- **MCP endpoint:** `https://api.kagelogic.com/mcp/baseball`
- **Try it:** `List MLB standings for the current season.`
- **Docs:** https://kagelogic.com/services/baseball

### Ice hockey stats API

Ice hockey scores, fixtures, standings and match stats, live for AI agents.

- **Best for:** NHL fixtures, live scores, standings and season analytics
- **MCP endpoint:** `https://api.kagelogic.com/mcp/ice-hockey`
- **Try it:** `Show today's NHL fixtures and live scores.`
- **Docs:** https://kagelogic.com/services/ice-hockey

### Handball data API

Handball scores, fixtures, standings and match stats, live for AI agents.

- **Best for:** handball fixtures, live scores, standings and team form
- **MCP endpoint:** `https://api.kagelogic.com/mcp/handball`
- **Try it:** `List this week's handball fixtures.`
- **Docs:** https://kagelogic.com/services/handball

### Volleyball data API

Volleyball scores, fixtures, standings and match stats, live for AI agents.

- **Best for:** volleyball fixtures, standings, team form and head-to-head
- **MCP endpoint:** `https://api.kagelogic.com/mcp/volleyball`
- **Try it:** `Show volleyball league standings and team form.`
- **Docs:** https://kagelogic.com/services/volleyball

### Stock photos & video API

Search stock photos and videos by keyword and return preview-ready media details.

- **Best for:** stock photo and HD video search with media detail
- **MCP endpoint:** `https://api.kagelogic.com/mcp/stock-photos-videos`
- **Try it:** `Find five stock photos of a mountain sunrise.`
- **Docs:** https://kagelogic.com/services/stock-photos-videos

### SVG icon API

Search SVG icon collections and fetch sanitized vector markup for UI and design work.

- **Best for:** searching SVG icons and fetching sanitized icon markup
- **MCP endpoint:** `https://api.kagelogic.com/mcp/stock-svg`
- **Try it:** `Search SVG icons for cart and return the sanitized markup.`
- **Docs:** https://kagelogic.com/services/stock-svg

### Royalty-free music & SFX API

Search stock music and sound effects and return audio details for media projects.

- **Best for:** royalty-free background music and sound effects
- **MCP endpoint:** `https://api.kagelogic.com/mcp/stock-sfx-music`
- **Try it:** `Find royalty-free background music loops for a product video.`
- **Docs:** https://kagelogic.com/services/stock-sfx-music

### Text-to-speech API

List voices and languages, then turn text into speech audio ready to download.

- **Best for:** native-named voices and one MP3 voiceover from text
- **MCP endpoint:** `https://api.kagelogic.com/mcp/text-to-speech`
- **Try it:** `Generate an MP3 voiceover for this paragraph in English.`
- **Docs:** https://kagelogic.com/services/text-to-speech

### YouTube transcript API

Fetch YouTube transcripts in available languages, with timed caption segments.

- **Best for:** transcript languages, snippets and translation
- **MCP endpoint:** `https://api.kagelogic.com/mcp/youtube-transcripts`
- **Try it:** `Fetch the English transcript for this YouTube video.`
- **Docs:** https://kagelogic.com/services/youtube-transcripts

### App store reviews API

Read App Store and Google Play reviews to spot complaints and recurring issues.

- **Best for:** Apple App Store and Google Play reviews with filtering
- **MCP endpoint:** `https://api.kagelogic.com/mcp/app-reviews`
- **Try it:** `Pull the latest twenty App Store reviews for this app.`
- **Docs:** https://kagelogic.com/services/app-reviews

### Tourist places & destinations API

Search travel listings and places, with details, reviews, amenities and media.

- **Best for:** places, galleries, reviews, amenities and about info
- **MCP endpoint:** `https://api.kagelogic.com/mcp/travel-places`
- **Try it:** `Find tourist places near this city with details.`
- **Docs:** https://kagelogic.com/services/travel-places


## Regional: shipping (Ongkir)

These servers cover Indonesia-specific shipping. If you ship from Indonesia, this is the section you want.

### Indonesian shipping (Ongkir) API

Indonesian shipping areas and courier rates by weight and destination.

- **Best for:** Indonesian area lookup and courier shipping rates
- **MCP endpoint:** `https://api.kagelogic.com/mcp/ongkir`
- **Try it:** `Calculate JNE shipping rates from Bandung to Jakarta for 1 kg.`
- **Docs:** https://kagelogic.com/services/ongkir


## Quickstart

1. Get an API key at https://kagelogic.com and verify your email.
2. Copy the config for your client from `configs/`, or run `examples/quickstart.sh`.
3. Ask your agent: `List the MCP tools on https://api.kagelogic.com/mcp/football and call the live-events tool.`

## Supported clients

- [Claude Code](#supported-clients) with a ready-to-paste config in `configs/`
- [VS Code / GitHub Copilot](#supported-clients) with a ready-to-paste config in `configs/`
- [Cline](#supported-clients) with a ready-to-paste config in `configs/`
- [Zed](#supported-clients) with a ready-to-paste config in `configs/`
- [Gemini CLI](#supported-clients) with a ready-to-paste config in `configs/`
- [OpenClaw](#supported-clients) with a ready-to-paste config in `configs/`
- [Hermes Agent](#supported-clients) with a ready-to-paste config in `configs/`
- [Cursor](#supported-clients) with setup steps in `configs/README.md`
- [Windsurf](#supported-clients) with setup steps in `configs/README.md`
- [OpenAI Codex CLI](#supported-clients) with setup steps in `configs/README.md`
- [opencode](#supported-clients) with setup steps in `configs/README.md`
- [Google Antigravity](#supported-clients) with setup steps in `configs/README.md`
- [Continue](#supported-clients) with setup steps in `configs/README.md`
- [JetBrains AI Assistant](#supported-clients) with setup steps in `configs/README.md`
- [Claude Desktop (remote)](#supported-clients) with setup steps in `configs/README.md`
- [ChatGPT (custom app/connector)](#supported-clients) with setup steps in `configs/README.md`
- [Raycast](#supported-clients) with setup steps in `configs/README.md`
- [Open WebUI / LibreChat (self-host)](#supported-clients) with setup steps in `configs/README.md`

Each client's file path and exact JSON/TOML shape is in [configs/](configs/README.md). Clients marked as UI-based are added through the app's connector settings.

## Pricing

| Package | Credits |
| --- | --- |
| Free starter (after email verification) | 1,000 |
| $10 | 100,000 |
| $25 | 300,000 |
| $50 | 1,000,000 |
| $100 | 2,200,000 |
| $250 | 6,000,000 |

Credits never expire and are charged only when a request succeeds. Each successful call costs the service weight in credits (3 or 5). Full details in [pricing.md](pricing.md).

## FAQ

**How do I add a remote MCP server to my client?** Point the client at the server URL (for example `https://api.kagelogic.com/mcp/football`) and set `Authorization: Bearer YOUR_KAGELOGIC_API_KEY`, or log in with OAuth.

**Does a failed request cost credits?** No. Credits are charged only when a request succeeds.

**Do credits expire?** No. Prepaid credits never expire.

**Can I rotate my key?** Yes. Each account has one active API key that you can rotate or revoke at any time.

## Contact and issues

Open a GitHub issue for bugs, feature requests, or credit questions. Product docs live at https://kagelogic.com, and API docs at https://api.kagelogic.com/api-docs.
