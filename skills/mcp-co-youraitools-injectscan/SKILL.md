# InjectScan

Scan text for prompt injection: risk score, verdict, matched spans. Built by Crypto Money Maker

Hosted MCP server `https://api.youraitools.co/injectscan/mcp`, listed in the official MCP registry as `co.youraitools/injectscan`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Scan text for prompt injection** (`finance.injectscan_scan_text.get`): Scans untrusted text for prompt injection before your agent reads or acts on it: web page text, emails, documents, tool results or another agent's message. Flags instruction overrides, jailbreak personas, system-prompt extraction, fake delimiters, exfiltration URLs, tool hijacking, hidden Unicode and encoded payloads (deterministic rules). Use scan_url when you only have a link (it also checks hidden HTML) and scan_tools for MCP tool definitions. Text up to 100000 characters. Free: 30 calls/day per IP shared by scan_text, scan_url and scan_tools, with full results (max 10/min; invalid input is
