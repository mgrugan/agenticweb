# AutoMessage

Find a texting assistant for your goals in AutoMessage's public catalog.

Hosted MCP server `https://textwithassistants.com/mcp`, listed in the official MCP registry as `com.auto-units/auto-message`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find AutoMessage assistant** (`shopping.auto_message_find_assistant.search`): Find a texting assistant in AutoMessage's fixed public catalog when the user asks which assistant covers a topic. Accepts a supported topic and returns its catalog id. get_assistant returns the assistant's name, specialty and signup page. The tools cannot send texts, enroll users, access accounts or read conversations. Returns a catalog id. No background work is started.
