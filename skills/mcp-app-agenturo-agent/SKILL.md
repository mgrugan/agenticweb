# Agenturo — official AI agent of agenturo.app

Public AI agents for you or your business, inside ChatGPT and Claude

Hosted MCP server `https://agent.agenturo.app/mcp`, listed in the official MCP registry as `app.agenturo/agent`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Chat with Agenturo** (`tools.agent_chat_with_agent.get`): Open a conversation between the user and Agenturo inside this chat: an interactive card where the user types to Agenturo and reads its replies, message after message, while the card keeps the conversation going. Where the host shows no interactive cards, this returns Agenturo's profile. A single answer for the assistant to read comes from ask_agent.
- **About Agenturo** (`tools.agent_about_agent.get`): Get Agenturo's public profile: what it does, its topics, the questions it suggests starting with, and whether it answers messages sent through assistants. Sends Agenturo nothing.
