# ApiChangelogs — AI & Dev API Sunsets, Billing Cliffs & Changelogs

Zero-auth AI model sunset dates, billing cliffs, repo audits, and official API changelogs.

Hosted MCP server `https://apichangelogs.com/mcp`, listed in the official MCP registry as `com.apichangelogs/ledger`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Upcoming AI Model Sunsets** (`developer.ledger_upcoming_sunsets.get`): Retrieve AI models scheduled for deprecation or shutdown within a future lookahead window, sorted by urgency with exact shutdown dates, recommended migrations, and canonical URLs.
- **List Hidden AI Billing Cliffs** (`developer.ledger_get_billing_traps.get`): Retrieve AI models that have hidden billing cliffs such as 2x long-context pricing above 128k/200k/272k tokens, extended (>1h) prompt cache write surcharges, or audio token multipliers, including base $/1M rates and exact multiplier details.
- **List Recent Silent API & Price Diffs** (`developer.ledger_get_recent_diffs.get`): Fetch verified append-only diffs of recent AI API pricing changes, newly added model sunset dates, context window updates, and official documentation edits with SHA-256 hashes and permanent URLs.
- **Search Official API Changelogs** (`developer.ledger_search_changelogs.search`): Search normalized official API changelogs, OpenAPI spec commits, and SDK releases across 15+ platforms (OpenAI, Anthropic, Google Gemini, Stripe, GitHub, Cloudflare, Vercel, Supabase, Resend, Twilio, Mistral, xAI, Groq, ElevenLabs, and MCP).
