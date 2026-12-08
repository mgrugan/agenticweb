# IKANGAI Vibe Support

Safety notices and real examples for people who build apps with AI coding tools. Free, no key.

Hosted MCP server `https://vibe.ikangai.com/mcp`, listed in the official MCP registry as `com.ikangai/vibe-support`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Vibe Support** (`tools.vibe_support_search.search`): Find notices, showcase entries and Toolbox tools by a few words, for example 'stripe refund', 'delete user data', 'supabase access rules' or 'multiplayer game'. Use this first when you know what the person is about to do. Returns the best matches with their ids; call get_notice for one in full.
- **List safety notices** (`tools.vibe_support_list_notices.get`): List the safety and upkeep notices: title, topic, who each one is for, a summary and its id. Pass the tool the person builds with to get only what applies to it. Use this before work on login, payments, personal data or deleting data, and when asked what to check before going live. Call get_notice with an id for the checklist, the steps and the messages to paste.
- **Where tools post updates** (`tools.vibe_support_list_tool_updates.get`): Where each AI building tool announces changes and security fixes, and whether it keeps a dated list of security fixes.
- **What people have built with AI** (`tools.vibe_support_list_showcase.get`): Real games, rebuilt apps and tools that people made mainly with AI coding tools: who built it and with what, and a summary. Use it when the person wants ideas, asks what is possible, or doubts they can build something. Each entry rests on the builder's own account and another source; the projects are not tested by us. Call get_notice with an id for how it was built and what was hard.
- **Ready-made tools and add-ons** (`tools.vibe_support_list_toolbox.get`): Tools that already exist, add-ons for AI coding tools, safety tools, and popular tools to be careful with. Each has a plain description, its licence, when it was last updated and any caution. Being listed is not a safety check.
