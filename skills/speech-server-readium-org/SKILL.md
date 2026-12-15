# Readium Speech Server

Remote TTS HTTP service for the Readium ecosystem. Exposes voices and synthesis behind a uniform provider interface.

- **Category:** web
- **Website:** https://speech-server.readium.org
- **API:** https://speech-server.readium.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Readiness probe

`web.speech_server_readiu_health.get` · `GET /readyz` · passed 3/3 live tests, ~883 ms

Returns 200 when the app is ready (models loaded, deps available). 503 otherwise.

Example:

```json
{
  "action": "web.speech_server_readiu_health.get",
  "inputs": {}
}
```

### Server-wide capabilities

`web.speech_server_readiu_service.get` · `GET /service` · passed 3/3 live tests, ~1369 ms

Server-wide, per-provider **capabilities** — kept separate from `/voices` so this isn't repeated on every voice: supported output formats + default, request limits, and per provider the installed-language summary plus default quality/controls (what the provider CAN do — `controls` includes `false` entries, unlike the enabled-only shape on `/voices`). The voices themselves are on `GET /voices`; ful

Example:

```json
{
  "action": "web.speech_server_readiu_service.get",
  "inputs": {}
}
```

### List available TTS voices

`web.speech_server_readiu_voices.list` · `GET /voices` · passed 3/3 live tests, ~902 ms

The voices **actually installed** on this deployment (realtime) — each voice's `language` and `otherLanguages` reflect what's loaded now, bounded by `LANGUAGES` + `VOICE_LANGUAGES`. Fields left at their default (e.g. no `gender`, no cross-language `otherLanguages`) are omitted from the response. `quality` is the provider's default merged into each voice; `controls` is provider-wide only and lives 

| Input | Required | Type | Tested with |
|---|---|---|---|
| `language` | no | string |  |
| `provider` | no | string |  |
| `offset` | no | integer |  |
| `limit` | no | string | `"5"` |

Example:

```json
{
  "action": "web.speech_server_readiu_voices.list",
  "inputs": {
    "limit": "5"
  }
}
```

## Site map

Crawled 1 page(s) on https://speech-server.readium.org.

## Not used

- `/healthz`: housekeeping endpoint (health/version), not useful to people

