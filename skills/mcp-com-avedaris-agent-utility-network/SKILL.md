# Agent Utility Network (AveDaris)

Paid agent tools over x402 (Base USDC): company/vendor research, domain trust, web page reading.

Hosted MCP server `https://api.avedaris.com/mcp`, listed in the official MCP registry as `com.avedaris/agent-utility-network`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search AUN utilities (free)** (`tools.agent_utility_networ_search_utilities.search`): Free and read-only; never charges. Start here to pick one of the public paid utilities for a job. Returns ranked matches with id, method, URL, price and a one-line summary. Leave task empty to list every utility.
- **Find the right AUN utility (free)** (`tools.agent_utility_networ_network_capabilities.get`): Free. Find the right paid AUN utility for a task and get its x402 HTTP path and price. Covers all public utilities, including vendor.intelligence (company research, company lookup, vendor checks, supplier and KYB pre-screening from public web evidence, $0.04; also a paid MCP tool, vendor_intelligence) and $0.001 primitives (json.validate, url.parse, text.slugify, email.normalize, uuid.validate, base64, querystring). Example: {"task":"research a vendor company website"}. Omit task for the full catalog.
