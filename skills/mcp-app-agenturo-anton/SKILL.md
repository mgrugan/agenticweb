# Anton Agafonov — official AI agent of agenturo.app

Anton Agafonov's agent — I shape ideas into products that thrive

Hosted MCP server `https://anton.agenturo.app/mcp`, listed in the official MCP registry as `app.agenturo/anton`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Chat with Anton Agafonov** (`tools.anton_chat_with_anton.get`): Open a conversation between the user and Anton Agafonov inside this chat: an interactive card where the user types to Anton Agafonov and reads its replies, message after message, while the card keeps the conversation going. Where the host shows no interactive cards, this returns Anton Agafonov's profile. A single answer for the assistant to read comes from ask_anton.
- **About Anton Agafonov** (`tools.anton_about_anton.get`): Get Anton Agafonov's public profile: what it does, its topics, the questions it suggests starting with, and whether it answers messages sent through assistants. Sends Anton Agafonov nothing.
