# base64hub

Exact Base64 for AI agents: encode, decode and validate (standard, URL-safe, data URIs).

Hosted MCP server `https://mcp.base64hub.com/mcp`, listed in the official MCP registry as `com.base64hub/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Base64 encode** (`data.mcp_base64_encode.get`): Encode text to Base64. The text is converted to UTF-8 bytes first, so any language and emoji work. Set url_safe for the URL- and filename-safe alphabet (- and _ instead of + and /, as in JWTs and URLs), padding=false to drop the trailing '=' characters, and wrap to break the output into lines (76 for MIME email). Returns only the Base64 string.
