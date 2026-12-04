# Tells

Score text 0 to 100 for chatbot habits like filler, em dashes and buzzwords, each one marked.

Hosted MCP server `https://tells.clawhard.com/mcp`, listed in the official MCP registry as `com.clawhard/tells`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check writing for AI-sounding habits** (`tools.tells_tells_check_writing.get`): Use when the user asks whether a piece of writing sounds like AI, wants an email, post, essay or cover letter checked for chatbot habits before sending, or wants to know which phrases to fix. Returns a 0-100 score, a verdict, and each habit found (chatbot words like "delve" and "tapestry", "not X, it's Y" framing, em-dash overuse, assistant filler, fake suspense, stiff transitions, markdown leftovers and more) with examples and why readers notice it. It is a habit check, not an AI detector, and short texts give rough scores. Example: {"text": "<the draft to check>"}. To rewrite, use your own j
