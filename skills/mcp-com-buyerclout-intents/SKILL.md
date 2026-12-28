# BuyerClout purchase intents

Register, correct or delete a planned purchase on BuyerClout, an early-access group-buying list.

Hosted MCP server `https://buyerclout.com/mcp`, listed in the official MCP registry as `com.buyerclout/intents`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get BuyerClout status** (`tools.intents_get_status.get`): Read what BuyerClout is, what stage it is at, what can be done through this server today and what does not exist yet. Reads nothing about any person or entry. Call this before describing BuyerClout to a user.
- **Get the intent record schema** (`tools.intents_get_intent_schema.get`): Read the JSON Schema of the record that register_intent and update_intent accept: field names, allowed values and size limits. Reads nothing about any person or entry.
