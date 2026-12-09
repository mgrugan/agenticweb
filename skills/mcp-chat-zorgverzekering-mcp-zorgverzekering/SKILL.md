# Zorgverzekering.chat: Dutch health insurance

Dutch health insurance (zorgverzekering): premiums, coverage, providers, yearly cost. Not advice.

Hosted MCP server `https://mcp.zorgverzekering.chat/mcp`, listed in the official MCP registry as `chat.zorgverzekering.mcp/zorgverzekering`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get intake questions** (`tools.zorgverzekering_get_intake_schema.get`): Returns the ordered intake questionnaire for building a Scenario for bereken_jaarkosten: insurance year, persons with year of birth, optional planned care as categories and counts (only if the user offers it; no diagnoses), care providers to keep, preference for choice of providers, voluntary deductible (vrijwillig eigen risico), collective contract (collectiviteit), payment term and current policy. Each question lists its allowed values and the Scenario field it maps to. Ask only what is needed, in this order. Provides information, not advice: the user makes the decision and signs up with the
