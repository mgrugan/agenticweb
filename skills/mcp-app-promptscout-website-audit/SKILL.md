# PromptScout Website Audit

Free website audit for AI search: checks up to 5 public pages and lists fixes. No account needed.

Hosted MCP server `https://check.promptscout.app/mcp?source=mcp-registry`, listed in the official MCP registry as `app.promptscout/website-audit`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Answer AI visibility questions** (`search.website_audit_promptscout_get_aeo_geo_guid.get`): A reviewed, static guide to appearing in AI search. It covers ChatGPT search, Google AI Overviews and AI Mode, AEO versus GEO versus SEO, missing brand mentions, AI crawlers, llms.txt, schema, FAQs, content choices and measurement. With a question ID, it returns a direct answer, short steps, a way to check the result and public sources. With one to three topic IDs, it returns guidance per topic: the evidence needed, actions, checks, limits and sources. With neither, it returns the index of question IDs and topics. Other values return an INVALID_INPUT error. The guide never crawls or scans a we
