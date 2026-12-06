# noback

Publish AI-made HTML apps as shareable links that save and sync data.

Hosted MCP server `https://apps.noback.page/mcp/signin`, listed in the official MCP registry as `app.noback/noback`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Read the app guide** (`data.noback_get_sdk.get`): Returns noback's guide for writing apps, in English, as Markdown in `markdown`: how a single-file HTML app saves and shares data (localStorage, window.storage or app.db), what works inside noback, packages, limits and publishing. Read-only.
- **Check an app** (`data.noback_validate_app.get`): Checks an app (html or zipBase64) against noback's rules and the account's plan, without publishing anything or running its code. Returns { ok, errors, warnings } and, when available, the security review (verdict ok, warning or block). A block returns ok: false with the error REVIEW_BLOCK and no reasons; it can't be published, and blocks can be appealed at hola@noback.app. Each error and warning has a code, a message and a fix. Errors prevent publishing; warnings are informational. Warning NO_APP_DB with certain: true means what people enter is lost when the page reloads; STATIC_LIST means the
