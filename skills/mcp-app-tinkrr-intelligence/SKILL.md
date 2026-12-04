# app.tinkrr/intelligence

Bitcoin and YouTube video intelligence for AI agents. Pay-per-call via x402 USDC on Base.

Hosted MCP server `https://tinkrr-api.tinkrr.workers.dev/mcp`, listed in the official MCP registry as `app.tinkrr/intelligence`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Bitcoin Fee Forecast** (`media.intelligence_get_btc_fees.get`): Real-time fee estimates (sat/vB) with congestion tier and cost examples for next-block, 30-min, 1-hr. Free call returns a preview of the output shape and the paid x402 request; live data costs $0.005 USDC per call.
- **Mempool Intelligence** (`media.intelligence_get_mempool_intel.get`): Mempool congestion tier, blocks-to-clear estimate, RBF timing signal, and agent decision flags. Free call returns a preview of the output shape and the paid x402 request; live data costs $0.003 USDC per call.
- **Video Script Generator** (`media.intelligence_generate_video_script.get`): Generate a complete YouTube script from a topic: hook, timed sections, visual directions. Free call returns a preview of the output shape and the paid x402 request; live data costs $0.05 USDC per call.
