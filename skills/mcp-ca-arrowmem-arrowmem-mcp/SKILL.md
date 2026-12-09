# ca.arrowmem/arrowmem-mcp

Canadian public-sector data and legal information for AI agents, paid per call in USDC over x402

Hosted MCP server `https://mcp.arrowmem.ca/mcp`, listed in the official MCP registry as `ca.arrowmem/arrowmem-mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check model server hardening** (`data.arrowmem_mcp_check_ollama_hardening.get`): Checks whether a self-hosted model server install still matches the hardening guide's defaults, given the diagnostic output your own machine (or AI tool) already produced locally - this tool never reaches your machine or network, it only reasons over what you send it. Checks: host environment variable safety, loopback-only reachability on the model server and reverse proxy ports, the reverse proxy configuration's bind directive and credential enforcement, a unique (non-shared) credential, and disk encryption - each check resolves to PASS, FAIL, or UNVERIFIABLE (never guessed), the same three p
- **Check model server loopback exposure** (`data.arrowmem_mcp_check_ollama_loopback.get`): Checks one thing: whether your self-hosted model server is reachable from outside the machine. Given the diagnostic output your own machine (or AI tool) already produced locally - this tool never reaches your machine or network, it only reasons over what you send it. Resolves to PASS, FAIL, or UNVERIFIABLE (never guessed). On FAIL, returns the complete fix. Nothing you submit is stored, logged, or retained.
- **ArrowBridge info** (`data.arrowmem_mcp_get_arrowbridge_info.get`): ArrowBridge, the local-first / own-hardware half of ArrowMem's privacy design - what it does today and what is still planned, not live.
- **Data Dignity Standard** (`data.arrowmem_mcp_get_data_dignity_standard.get`): The Data Dignity Standard (v0.5, draft for public comment): a free, open, testable standard for what happens to a person's data when an AI agent interacts with a site on their behalf, and how sites and agents are graded against it.
- **Model server hardening guide** (`data.arrowmem_mcp_get_hardening_guide.get`): The full, live-tested procedure for hardening a self-hosted model server (mesh-only reachability, loopback-only bind, unique per-install credentials, disk encryption, a doctor script). Free tool, no API key required.
