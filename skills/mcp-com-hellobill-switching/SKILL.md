# helloBill

Set up or switch UK home bills: energy, broadband, water, council tax and TV licence.

Hosted MCP server `https://hellobill.com/mcp`, listed in the official MCP registry as `com.hellobill/switching`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **How the helloBill tools fit together** (`tools.switching_get_guide.get`): Returns this server's instructions: the order the tools are called in, what each needs, and what only the customer can do on helloBill's page. Only needed if your client did not pass you this server's instructions.
