# CFO+

Read-only facts on CFO+: 138 business activities, model questions, pricing, how numbers are made.

Hosted MCP server `https://cfoplus.ai/mcp`, listed in the official MCP registry as `ai.cfoplus/cfo`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **find_activity** (`tools.cfo_find_activity.search`): Find the CFO+ activity (of all CFO+ activities, in 11 sectors) that matches a business description, e.g. "عيادة أسنان" or "coffee shop". Returns keys to use with activity_details.
- **pricing** (`tools.cfo_pricing.get`): CFO+ plans and prices as published on cfoplus.ai, the launch offer, the refund guarantee, AI FP&A and the Academy.
- **services_after_the_model** (`tools.cfo_services_after_the_model.get`): The fifteen services that read the same financial model (funding, valuation, files, analysis, follow-up, opportunities), in five families.
- **how_the_numbers_are_made** (`tools.cfo_how_the_numbers_are_made.get`): How CFO+ produces its figures: fixed engines, AI explains and never generates, provisional values with sources, and what the checks do and do not mean.
- **get_started** (`tools.cfo_get_started.get`): Links to start a free model (three fields: name, email, password), download a finished sample model, or book an AI FP&A demo.
- **search** (`tools.cfo_search.search`): Search CFO+ published content: all the activities (questions, revenue lines, cost items), plans and prices, services after the model, how figures are made, and the site's FAQ. Returns ids for fetch.
