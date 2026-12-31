# MCP servers for AI agents

Remote MCP servers that give your agent live sports, stock media, shipping, and data from one API key. 15 servers published to the [official MCP Registry](https://registry.modelcontextprotocol.io/?q=kagelogic).

- **Start here:** create an account at https://dashboard.kagelogic.com, verify your email, and copy your API key. Then paste this into your client's MCP config:

```json
{
  "mcpServers": {
    "text-to-speech": {
      "type": "http",
      "url": "https://api.kagelogic.com/mcp/text-to-speech",
      "headers": { "Authorization": "Bearer YOUR_KAGELOGIC_API_KEY" }
    }
  }
}
```

- **All servers at once:** configs for Claude Code, VS Code, Cline, Zed, Gemini CLI, OpenClaw, and Hermes are in `configs/`.
- **Pricing:** free starter credits after email verification; paid credits never expire and are charged only when a request succeeds. See [pricing.md](pricing.md).
- **Docs:** every server also has an OpenAPI spec under `docs/<slug>/openapi.json`.

## What is MCP

Model Context Protocol (MCP) is the open standard AI clients use to call tools and data sources. These servers are remote: you point your client at a URL and pass a key, with no local install.

## Catalog

### Text-to-speech API

List voices and languages, then turn text into speech audio ready to download.

- **Best for:** native-named voices and one MP3 voiceover from text
- **MCP endpoint:** `https://api.kagelogic.com/mcp/text-to-speech`
- **Try it:** `Generate an MP3 voiceover for this paragraph in English.`
- **Docs:** https://kagelogic.com/services/text-to-speech

<details><summary>Example response</summary>

```json
{
  "language_code": "en-US",
  "language": "English",
  "country": "United States",
  "country_code": "US",
  "voices": [
    {
      "id": "v1_38332570f4dc",
      "name": "Mary",
      "gender": "female",
      "quality": "hd"
    },
    {
      "id": "v1_ed2d9fd98736",
      "name": "James",
      "gender": "male",
```

Trimmed. Full sample: [`snippets/text-to-speech.json`](snippets/text-to-speech.json)
</details>

### Stock photos & video API

Search stock photos and videos by keyword and return preview-ready media details.

- **Best for:** stock photo and HD video search with media detail
- **MCP endpoint:** `https://api.kagelogic.com/mcp/stock-photos-videos`
- **Try it:** `Find five stock photos of a mountain sunrise.`
- **Docs:** https://kagelogic.com/services/stock-photos-videos

<details><summary>Example response</summary>

```json
{
  "photos": [
    {
      "id": "12377231",
      "title": "A Green Trees in the Forest",
      "description": "Dense greenery in a tranquil forest setting with tall trees and natural light.",
      "width": 1965,
      "height": 3488,
      "aspect_ratio": 0.5633600917431193,
      "preview_url": "https://images.pexels.com/photos/12377231/pexels-photo-12377231.jpeg?auto=compress&cs=tinysrgb&h=130",
      "preview_kind": "image"
    },
    {
      "id": "40016974",
      "title": "Waterbuck Grazing in Cantabria Park",
      "description": "Close-up of a waterbuck grazing in Cabárceno, Cantabria, Spain's scenic parkland.",
```

Trimmed. Full sample: [`snippets/stock-photos-videos.json`](snippets/stock-photos-videos.json)
</details>

### SVG icon API

Search SVG icon collections and fetch sanitized vector markup for UI and design work.

- **Best for:** searching SVG icons and fetching sanitized icon markup
- **MCP endpoint:** `https://api.kagelogic.com/mcp/stock-svg`
- **Try it:** `Search SVG icons for cart and return the sanitized markup.`
- **Docs:** https://kagelogic.com/services/stock-svg

<details><summary>Example response</summary>

```json
{
  "total": 1778,
  "offset": 0,
  "next_offset": 12,
  "collections": [
    {
      "id": "7295",
      "slug": "retro-dining-line-icons",
      "description": "",
      "icon_count": 37,
      "license": "",
      "license_owner": "叁叁sanh",
      "license_link": "",
      "preview": [
        {
          "id": "547925",
```

Trimmed. Full sample: [`snippets/stock-svg.json`](snippets/stock-svg.json)
</details>

### YouTube transcript API

Fetch YouTube transcripts in available languages, with timed caption segments.

- **Best for:** transcript languages, snippets and translation
- **MCP endpoint:** `https://api.kagelogic.com/mcp/youtube-transcripts`
- **Try it:** `Fetch the English transcript for this YouTube video.`
- **Docs:** https://kagelogic.com/services/youtube-transcripts

<details><summary>Example response</summary>

```json
{
  "videoId": "dQw4w9WgXcQ",
  "language": "English",
  "languageCode": "en",
  "isGenerated": false,
  "isTranslated": false,
  "translationOf": null,
  "snippets": [
    {
      "text": "[♪♪♪]",
      "start": 1.36,
      "duration": 1.68
    },
    {
      "text": "♪ We&#39;re no strangers to love ♪",
      "start": 18.64,
```

Trimmed. Full sample: [`snippets/youtube-transcripts.json`](snippets/youtube-transcripts.json)
</details>

### App store reviews API

Read App Store and Google Play reviews to spot complaints and recurring issues.

- **Best for:** Apple App Store and Google Play reviews with filtering
- **MCP endpoint:** `https://api.kagelogic.com/mcp/app-reviews`
- **Try it:** `Pull the latest twenty App Store reviews for this app.`
- **Docs:** https://kagelogic.com/services/app-reviews

<details><summary>Example response</summary>

```json
{
  "reviews": [
    {
      "id": "f3f4aa4f-7e96-462b-a3a8-be8fdf55c49e",
      "userName": "Ayub Rahmanda",
      "userImage": "https://play-lh.googleusercontent.com/a-/ALV-UjVrWwWGEZZKhRe...",
      "date": "2026-12-27T11:50:28.790Z",
      "score": 1,
      "scoreText": "1",
      "url": "https://play.google.com/store/apps/details?id=id.bmri.livin&...",
      "title": null,
      "text": "cacat aplikasinya, sering stuck, terutama waktu buka rekenin...",
      "replyDate": "2026-12-27T11:57:55.562Z",
      "replyText": "Halo Sahabat @Ayub Rahmanda, mohon maaf atas ketidaknyamanan...",
      "version": "3.10.0",
      "thumbsUp": 0,
```

Trimmed. Full sample: [`snippets/app-reviews.json`](snippets/app-reviews.json)
</details>

### Royalty-free music & SFX API

Search stock music and sound effects and return audio details for media projects.

- **Best for:** royalty-free background music and sound effects
- **MCP endpoint:** `https://api.kagelogic.com/mcp/stock-sfx-music`
- **Try it:** `Find royalty-free background music loops for a product video.`
- **Docs:** https://kagelogic.com/services/stock-sfx-music

<details><summary>Example response</summary>

```json
{
  "query": "cinematic",
  "offset": 0,
  "limit": 20,
  "next_offset": 20,
  "items": [
    {
      "id": "102932",
      "name": "Cinematic Tension Swell 10",
      "duration_seconds": 18,
      "bpm": null,
      "moods": [],
      "genres": [],
      "source": "storyblock",
      "thumbnail_url": "https://images.unsplash.com/photo-1468231300737-ecd13d75ce6f?ixlib=rb-1.2.1&q=80&fm=jpg&crop=entropy&cs=tinysrgb&w=200&fit=max&ixid=eyJhcHBfaWQiOjE2MDg4OH0"
    },
```

Trimmed. Full sample: [`snippets/stock-sfx-music.json`](snippets/stock-sfx-music.json)
</details>

### Tourist places & destinations API

Search travel listings and places, with details, reviews, amenities and media.

- **Best for:** places, galleries, reviews, amenities and about info
- **MCP endpoint:** `https://api.kagelogic.com/mcp/travel-places`
- **Try it:** `Find tourist places near this city with details.`
- **Docs:** https://kagelogic.com/services/travel-places

<details><summary>Example response</summary>

```json
{
  "suggestions": [
    {
      "title": "Bandung",
      "subtitle": "Java, Indonesia",
      "geo_id": 297704,
      "content_id": null,
      "content_type": "geo"
    },
    {
      "title": "bandung things to do",
      "subtitle": "Java, Indonesia",
      "geo_id": 297704,
      "content_id": null,
      "content_type": "attraction"
    }
```

Trimmed. Full sample: [`snippets/travel-places.json`](snippets/travel-places.json)
</details>

### Vacation rental stays API

Search stays and read details, photos, availability, reviews, and policies.

- **Best for:** vacation-rental search, listing details, photo tours, availability calendar, recent reviews, and policies with dates, guests, and currency
- **MCP endpoint:** `https://api.kagelogic.com/mcp/airbnb`
- **Try it:** `Find stays in Paris for 2 adults next month, then show the top result's amenities, photos, recent reviews, and cancellation policy.`
- **Docs:** https://kagelogic.com/services/airbnb

### Stock market data API

Stock quotes, charts, company fundamentals, analyst views, financials, and news.

- **Best for:** stock quotes, price charts, company fundamentals, analyst views, financial statements, and stock news
- **MCP endpoint:** `https://api.kagelogic.com/mcp/stock-market`
- **Try it:** `Compare NVDA and AAPL quotes, then show NVDA's analyst targets, recent filings, and next earnings date.`
- **Docs:** https://kagelogic.com/services/stock-market

<details><summary>Example response</summary>

```json
{
  "quotes": [
    {
      "symbol": "NVDA",
      "name": "NVIDIA Corporation",
      "quoteType": "EQUITY",
      "exchange": "NMS",
      "exchangeName": "NasdaqGS",
      "currency": "USD",
      "marketState": "OVERNIGHT",
      "updatedAt": "2026-12-30T21:00:00.000Z",
      "price": {
        "last": 136.67,
        "change": -3.44,
        "changePercent": -2.45522,
        "previousClose": 140.11,
```

Trimmed. Full sample: [`snippets/stock-market.json`](snippets/stock-market.json)
</details>


## Sports APIs

Live scores, fixtures, standings, and match stats for football, basketball, tennis, baseball, ice hockey, handball, and volleyball.

### Football API for live scores & stats

Football scores, fixtures, standings, squads and head-to-head stats, live for AI agents.

- **Best for:** live football scores, fixtures, standings and head-to-head
- **MCP endpoint:** `https://api.kagelogic.com/mcp/football`
- **Try it:** `Show live football scores for today's matches.`
- **Docs:** https://kagelogic.com/services/football

<details><summary>Example response</summary>

```json
{
  "date": "2026-12-24",
  "events": [
    {
      "matchId": 72531748,
      "seasonId": 143532,
      "tournamentId": 280,
      "uniqueTournamentId": 239,
      "categoryId": 44,
      "round": 15,
      "roundName": "15",
      "week": 52,
      "kickoff": {
        "uts": 1798056900,
        "iso": "2026-12-23T20:15:00.000Z",
        "timezone": "UTC",
```

Trimmed. Full sample: [`snippets/football.json`](snippets/football.json)
</details>

### NBA & basketball stats API

Basketball scores, fixtures, standings and match stats, live for AI agents.

- **Best for:** NBA and basketball box scores, standings and season stats
- **MCP endpoint:** `https://api.kagelogic.com/mcp/basketball`
- **Try it:** `Get tonight's NBA box scores by period.`
- **Docs:** https://kagelogic.com/services/basketball

<details><summary>Example response</summary>

```json
{
  "date": "2026-12-27",
  "events": [
    {
      "matchId": 72016966,
      "seasonId": 142578,
      "tournamentId": 727,
      "uniqueTournamentId": 1524,
      "categoryId": 113,
      "round": 14,
      "roundName": "14",
      "week": 52,
      "kickoff": {
        "uts": 1798344000,
        "iso": "2026-12-27T04:00:00.000Z",
        "timezone": "UTC",
```

Trimmed. Full sample: [`snippets/basketball.json`](snippets/basketball.json)
</details>

### Tennis API (ATP/WTA/ITF)

Tennis scores, fixtures, standings and match stats, live for AI agents.

- **Best for:** ATP, WTA and ITF fixtures, form and head-to-head
- **MCP endpoint:** `https://api.kagelogic.com/mcp/tennis`
- **Try it:** `Show the head-to-head record for these two players this season.`
- **Docs:** https://kagelogic.com/services/tennis

<details><summary>Example response</summary>

```json
{
  "date": "2026-12-27",
  "events": [
    {
      "matchId": 75396634,
      "seasonId": 144812,
      "tournamentId": 194938,
      "uniqueTournamentId": 44567,
      "categoryId": 79,
      "round": 27,
      "roundName": "Quarterfinals",
      "week": 52,
      "kickoff": {
        "uts": 1798389000,
        "iso": "2026-12-27T16:30:00.000Z",
        "timezone": "UTC",
```

Trimmed. Full sample: [`snippets/tennis.json`](snippets/tennis.json)
</details>

### MLB stats API

Baseball scores, fixtures, standings and match stats, live for AI agents.

- **Best for:** MLB fixtures, standings, team form and season stats
- **MCP endpoint:** `https://api.kagelogic.com/mcp/baseball`
- **Try it:** `List MLB standings for the current season.`
- **Docs:** https://kagelogic.com/services/baseball

<details><summary>Example response</summary>

```json
{
  "date": "2026-12-27",
  "events": [
    {
      "matchId": 73668800,
      "seasonId": 145364,
      "tournamentId": 15224,
      "uniqueTournamentId": 14602,
      "categoryId": 775,
      "round": 6,
      "roundName": "6",
      "week": 52,
      "kickoff": {
        "uts": 1798345800,
        "iso": "2026-12-27T04:30:00.000Z",
        "timezone": "UTC",
```

Trimmed. Full sample: [`snippets/baseball.json`](snippets/baseball.json)
</details>

### Ice hockey stats API

Ice hockey scores, fixtures, standings and match stats, live for AI agents.

- **Best for:** NHL fixtures, live scores, standings and season analytics
- **MCP endpoint:** `https://api.kagelogic.com/mcp/ice-hockey`
- **Try it:** `Show today's NHL fixtures and live scores.`
- **Docs:** https://kagelogic.com/services/ice-hockey

<details><summary>Example response</summary>

```json
{
  "date": "2026-12-27",
  "events": [
    {
      "matchId": 73238750,
      "seasonId": 142508,
      "tournamentId": 125,
      "uniqueTournamentId": 256,
      "categoryId": 65,
      "round": 33,
      "roundName": "33",
      "week": 52,
      "kickoff": {
        "uts": 1798381800,
        "iso": "2026-12-27T14:30:00.000Z",
        "timezone": "UTC",
```

Trimmed. Full sample: [`snippets/ice-hockey.json`](snippets/ice-hockey.json)
</details>

### Handball data API

Handball scores, fixtures, standings and match stats, live for AI agents.

- **Best for:** handball fixtures, live scores, standings and team form
- **MCP endpoint:** `https://api.kagelogic.com/mcp/handball`
- **Try it:** `List this week's handball fixtures.`
- **Docs:** https://kagelogic.com/services/handball

<details><summary>Example response</summary>

```json
{
  "date": "2026-12-27",
  "events": [
    {
      "matchId": 72903240,
      "seasonId": 143732,
      "tournamentId": 742,
      "uniqueTournamentId": 245,
      "categoryId": 53,
      "round": 10,
      "roundName": "10",
      "week": 52,
      "kickoff": {
        "uts": 1798378200,
        "iso": "2026-12-27T13:30:00.000Z",
        "timezone": "UTC",
```

Trimmed. Full sample: [`snippets/handball.json`](snippets/handball.json)
</details>

### Volleyball data API

Volleyball scores, fixtures, standings and match stats, live for AI agents.

- **Best for:** volleyball fixtures, standings, team form and head-to-head
- **MCP endpoint:** `https://api.kagelogic.com/mcp/volleyball`
- **Try it:** `Show volleyball league standings and team form.`
- **Docs:** https://kagelogic.com/services/volleyball

<details><summary>Example response</summary>

```json
{
  "date": "2026-12-27",
  "events": [
    {
      "matchId": 74019348,
      "seasonId": 144496,
      "tournamentId": 850,
      "uniqueTournamentId": 517,
      "categoryId": 126,
      "round": 12,
      "roundName": "12",
      "week": 52,
      "kickoff": {
        "uts": 1798390800,
        "iso": "2026-12-27T17:00:00.000Z",
        "timezone": "UTC",
```

Trimmed. Full sample: [`snippets/volleyball.json`](snippets/volleyball.json)
</details>


## Regional: shipping (Ongkir)

These servers cover Indonesia-specific shipping. If you ship from Indonesia, this is the section you want.

### Indonesian shipping (Ongkir) API

Indonesian shipping areas and courier rates by weight and destination.

- **Best for:** Indonesian area lookup and courier shipping rates
- **MCP endpoint:** `https://api.kagelogic.com/mcp/ongkir`
- **Try it:** `Calculate JNE shipping rates from Bandung to Jakarta for 1 kg.`
- **Docs:** https://kagelogic.com/services/ongkir

<details><summary>Example response</summary>

```json
{
  "success": true,
  "areas": [
    {
      "id": "IDNP9IDNC22IDND2013IDZ40291",
      "name": "Antapani (Cicadas), Bandung, Jawa Barat. 40291",
      "country_name": "Indonesia",
      "country_code": "ID",
      "administrative_division_level_1_name": "Jawa Barat",
      "administrative_division_level_1_type": "province",
      "administrative_division_level_2_name": "Bandung",
      "administrative_division_level_2_type": "city",
      "administrative_division_level_3_name": "Antapani (Cicadas)",
      "administrative_division_level_3_type": "district",
      "postal_code": 40291
    }
```

Trimmed. Full sample: [`snippets/ongkir.json`](snippets/ongkir.json)
</details>


## Quickstart

1. Create an account at https://dashboard.kagelogic.com and verify your email.
2. Copy the config for your client from `configs/`, or run `examples/quickstart.sh`.
3. Ask your agent: `List the MCP tools on https://api.kagelogic.com/mcp/text-to-speech and call the first read tool.`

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

In real calls: 1,000 free credits = 200–333 successful calls. $10 = 20,000–33,333 calls.

Credits never expire and are charged only when a request succeeds. Each successful call costs the service weight in credits (3 or 5). Full details in [pricing.md](pricing.md).

## FAQ

**How do I add a remote MCP server to my client?** Point the client at the server URL (for example `https://api.kagelogic.com/mcp/football`) and set `Authorization: Bearer YOUR_KAGELOGIC_API_KEY`, or log in with OAuth.

**Does a failed request cost credits?** No. Credits are charged only when a request succeeds.

**Do credits expire?** No. Prepaid credits never expire.

**Can I rotate my key?** Yes. Each account has one active API key that you can rotate or revoke at any time.

## Contact and issues

Open a GitHub issue for bugs, feature requests, or credit questions. Product docs live at https://kagelogic.com, and API docs at https://api.kagelogic.com/api-docs.
