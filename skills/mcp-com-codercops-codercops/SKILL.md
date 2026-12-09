# codercops

Search developers and remote developer jobs on codercops, a hiring marketplace.

Hosted MCP server `https://api.codercops.com/mcp`, listed in the official MCP registry as `com.codercops/codercops`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search builders** (`shopping.codercops_search_builders.search`): Find public software developer profiles on codercops by skill. Returns a short card per builder with their public profile URL. Profile text is written by the builder.
- **Search jobs** (`shopping.codercops_search_jobs.search`): Open software jobs on codercops, searched by keywords and filtered by category and tech stack. Returns a card per job with its URL, best matches first. Job text is written by the hiring company.
- **Get pricing** (`shopping.codercops_get_pricing.get`): What is free on codercops, what costs credits and how much, the credit packs, and the managed recruiting terms.
