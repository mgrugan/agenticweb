# IPSchema

Check the caller's public IP, approximate location, ASN and HTTP/TLS connection details.

Hosted MCP server `https://ipschema.com/mcp`, listed in the official MCP registry as `com.ipschema/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_public_ip** (`places.mcp_get_public_ip.get`): Get the public IP and IP version. Reports this MCP request's network, which may belong to a proxy or cloud agent.
- **get_ip_info** (`places.mcp_get_ip_info.get`): Get the public IP, approximate location, time zone, ASN and network organization. Reports this MCP request's network, which may belong to a proxy or cloud agent.
- **get_connection_info** (`places.mcp_get_connection_info.get`): Get the HTTP version, TLS version, cipher and Cloudflare edge location. Reports this MCP request's network, which may belong to a proxy or cloud agent.
