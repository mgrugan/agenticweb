# ClipSmartAI MCP Studio

Zero-auth AI viral clip maker, podcast RSS hook scorer & 9:16 FFmpeg MCP server.

Hosted MCP server `https://clipsmartai.com/api/mcp`, listed in the official MCP registry as `com.clipsmartai/viral-clip-studio`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **compare_ai_clippers** (`media.viral_clip_studio_compare_ai_clippers.get`): Compare published editor plans for a given workload. Verify prices before buying.
- **get_creator_program** (`media.viral_clip_studio_get_creator_program.get`): Check creator portal availability and review published offers.
- **get_pricing** (`media.viral_clip_studio_get_pricing.get`): Read the terms and check the balance of a supplied MCP key. This tool is free.
- **prepare_checkout** (`media.viral_clip_studio_prepare_checkout.get`): Get a link to review 25 AI credits for $5. Only the user can complete checkout on Stripe.
