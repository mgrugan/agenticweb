# FetchDelta

Weather forecast, GPU rental prices, URL to Markdown, page monitoring, x402 data and agent card QA.

Hosted MCP server `https://fetchdelta.com/mcp`, listed in the official MCP registry as `com.fetchdelta/agent-tools`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Free: find tools and prices** (`travel.agent_tools_catalog.get`): Free: pass query for up to three matching tools, free preview examples and USDC prices. With a tool name and maxUsdPrice="0", read help.freeExample and help.note. Pass maxUsdPrice alone for all tools within that cap. Omit both for the complete service catalog. No execution or payment.
- **Free: seller payout and market coverage** (`travel.agent_tools_preview_market.get`): Free x402 demand sample and price bands. For a category scout pass category; for one seller's Base USDC payout and coverage pass host or service instead. Use the returned offer's mcpArguments with x402_scout. For x402_market omit filters. Not verified sales or identity.
- **Free: GPU sample and historical coverage** (`travel.agent_tools_preview_gpu.get`): Free GPU rental sample, coverage, dates, edition and checksums. Use requireDaily for daily UTC closes; check dailyIndex.dates. No model in mind? Use model=any with minVram for familyEstimates. Compare lowestTotalUsd and secondProviderTotalUsd (null if fewer than two providers) with your compute cap. To size a fleet use model, hours and budgetUsd instead of gpus for budgetEstimates. Call preview_gpu with one row's previewArguments. For a fixed workload choose purchaseByTask.rentalComparison for workload costs, weeklySeries for one family or fullArchive for all models. Each lists mcpTool, usdc a
