# HomeJab

Get real estate photography quotes, check availability, book shoots and retrieve delivered media.

Hosted MCP server `https://mcp.prod.homejab.com/mcp`, listed in the official MCP registry as `com.homejab/homejab`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List home services** (`media.homejab_listhomeservicepackages.get`): List the listing-prep services HomeJab can do to get a house ready to sell: cleaning before photos, lawn mowing, lockbox and sign installation, rekeying, lock cutting, pre-listing property checks and general work orders. Use it for "get my house ready to sell" or "prep a vacant listing". Works without signing in. Returns for each service: package_id (pass it as home_service_packages when getting a quote and when booking), name, description, price, and details_prompts: the questions the provider needs answered. Ask the customer those questions and pass the answers as free text in home_service_d
