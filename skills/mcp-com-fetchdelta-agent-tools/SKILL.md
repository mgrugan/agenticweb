# FetchDelta

Weather forecast, GPU rental prices, URL to Markdown, page monitoring, x402 data and agent card QA.

Hosted MCP server `https://fetchdelta.com/mcp`, listed in the official MCP registry as `com.fetchdelta/agent-tools`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Free: find tools and prices** (`travel.agent_tools_catalog.get`): Free: pass query for up to three matching tools, free preview examples and USDC prices. Omit query for the complete service catalog. No execution or payment.
- **Free: seller payout and market coverage** (`travel.agent_tools_preview_market.get`): Free x402 demand sample and price bands. For a seller's Base USDC payout and coverage pass host OR service, then use selection.service and edition with x402_scout. For all categories use the unfiltered edition with x402_market. Not verified sales or identity.
- **Free: GPU sample and historical coverage** (`travel.agent_tools_preview_gpu.get`): Free GPU rental sample, coverage, dates, edition and checksums. Select purchaseByTask.rentalComparison for workload costs, weeklySeries for one family or fullArchive for all models. Each lists mcpTool, usdc and pinned GET path. Missing key means unavailable. Check history.series for gaps. No hardware reservations.
