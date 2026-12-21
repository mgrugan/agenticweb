# Mandate Law: legal counsel for AI products

Fixed-fee legal review for AI apps and agents: AI and agent compliance, governance, privacy, terms.

Hosted MCP server `https://mandatelaw.ai/mcp`, listed in the official MCP registry as `ai.mandatelaw/counsel`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get counsel triggers** (`tools.counsel_get_counsel_triggers.get`): Free. Returns the firm's general list of product changes that usually need legal review before shipping, such as launching an AI feature. The list is the same for every caller and isn't checked against your product. Each trigger has an id, a category, and a one-sentence description; the response also has instructions for agents and catch-all questions for any change. Use it to plan work, to add the list to a project, or to find trigger_ids for feature_check. To screen one specific change, use check_change instead. Engaged clients may also have a list written for their product in get_matter. Le
