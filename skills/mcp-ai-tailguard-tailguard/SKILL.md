# Tailguard

Docs, skills and read-only checks for private transaction sending with back-run rebates.

Hosted MCP server `https://tailguard.ai/mcp`, listed in the official MCP registry as `ai.tailguard/tailguard`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the docs** (`developer.tailguard_search_docs.search`): Search Tailguard's docs and skills. Returns the best matching sections, with where to read more.
- **Read a docs page** (`developer.tailguard_read_doc.get`): Return one page of Tailguard's docs as Markdown. index: What Tailguard is, which URL to use, and what is open today. quickstart: Build your URL, send through it, and check what happened to a transaction. integrations: How to route sends for bots and agents, web apps, RPC providers, networks and pools, and how to fail over safely. code: Sending through Tailguard with viem, wagmi, ethers, web3.py, Go, Foundry and plain JSON-RPC, with a safe fallback. api: JSON-RPC methods, REST endpoints, limits and error codes of a Tailguard endpoint. rebates: How the split is worked out, the Settled event, and
- **Load a skill** (`developer.tailguard_get_skill.get`): Return step-by-step instructions for a job, or one of the skill's reference files. audit-rebates: Check Tailguard back-run rebates against the chain, for one transaction or a whole period, without trusting Tailguard's own numbers. Use when asked whether a rebate was paid, how much was earned, to reconcile a statement, or to verify the 80% split. debug-tailguard: Diagnose a Tailguard integration. Use when a send through base-rpc.tailguard.ai fails, a transaction seems stuck or unknown, a method is refused, or an expected back-run rebate did not arrive. forward-to-tailguard: Forward eth_sendRawT
- **Check an endpoint** (`developer.tailguard_check_endpoint.get`): Check that a Tailguard endpoint is up. With a wallet, also check that wallet's URL: chain, share, and whether back-runs are on. Sends no transaction.
