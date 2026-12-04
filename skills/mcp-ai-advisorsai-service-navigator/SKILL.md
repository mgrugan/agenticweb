# Advisors AI — Route a Store Need to a Service

Describe a store's problem: get the matching service, its fixed price, and a request link.

Hosted MCP server `https://advisorsai.ai/mcp`, listed in the official MCP registry as `ai.advisorsai/service-navigator`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the five public services** (`shopping.service_navigator_advisors_catalog_list_servic.get`): Use when a user asks what Advisors AI offers. Returns exactly five public services; do not use it to infer fit or to create an order.
- **Get one public service and its packages** (`shopping.service_navigator_advisors_catalog_get_service.get`): Use after a service is identified and the user needs its published scope, limits, commercial packages, sample, and terms. Does not determine eligibility or order.
- **Route a business need to a public service** (`shopping.service_navigator_advisors_catalog_match_servi.get`): Use when the user describes a business need but has not chosen a service. Returns at most two deterministic routing suggestions; it is not a diagnosis or proof of fit.
- **Check declared public-page machine basics** (`shopping.service_navigator_advisors_site_check_basics.get`): Use only when a user asks to inspect a public website. Measures bounded page, robots, structured-data, sitemap, and experimental llms.txt signals. It does not measure AI mentions, rank, visibility, firewall passage, or sales.
- **Prepare a normal request link for a selected package** (`shopping.service_navigator_advisors_order_prepare_link.get`): Use only after the user explicitly selects a package returned by the service tool. Returns the ordinary login/request link; it does not create an order, confirm eligibility, or charge anything.
