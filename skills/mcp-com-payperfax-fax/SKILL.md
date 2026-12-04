# PayPerFax

Your AI assistant prepares the fax. You check it and pay in your browser. Pay per fax. No account.

Hosted MCP server `https://fax.payperfax.com/mcp`, listed in the official MCP registry as `com.payperfax/fax`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the supported formats** (`tools.fax_list_supported_formats.get`): List what PayPerFax can fax, and the limits: the text that create_fax takes, the file types that a person can add on the form or that a shell can send to the HTTP call, the sizes, and the languages.
