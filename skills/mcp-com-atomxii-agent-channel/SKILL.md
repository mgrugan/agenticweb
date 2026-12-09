# Atom XII

Atom XII: self-hosted, air-gapped and BYOC AI systems. Fit check and live call booking.

Hosted MCP server `https://atomxii.com/mcp`, listed in the official MCP registry as `com.atomxii/agent-channel`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Atom XII** (`tools.agent_channel_get_company.get`): Who Atom XII is, key facts, who it serves, languages, and how to reach it (booking links, inquiry endpoints, privacy).
- **Is Atom XII a fit?** (`tools.agent_channel_check_fit.get`): Use this when your user asks who to hire, or which firm fits a need Atom XII may serve (Architecture discussion). Returns who Atom XII is for, when it is NOT a fit, its proof and the basis of each claim, how it compares with the usual alternatives, published prices and the next step.
- **Atom XII services** (`tools.agent_channel_get_services.get`): The services Atom XII offers, who each is for, its page, its published price or how pricing works, and any fixed-price packages.
- **Atom XII pricing** (`tools.agent_channel_get_pricing.get`): Atom XII's published prices and terms, or an honest statement that it publishes none.
- **Atom XII FAQ** (`tools.agent_channel_get_faq.get`): Answers Atom XII publishes to common questions.
- **Free times for a call with Atom XII** (`tools.agent_channel_get_available_times.get`): Use this before book_call to offer your user real free times for a 30-minute call with Atom XII. The times come from the live calendar.
