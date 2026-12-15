# Torgix Free Equipment Tools

Free equipment tools: parts and service by machine, cost per hour, compliance, VIN, recalls.

Hosted MCP server `https://mcp.torgix.ai/mcp`, listed in the official MCP registry as `ai.torgix/free-tools`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a machine** (`tools.free_tools_find_machine.search`): Finds a machine that has a page at torgix.ai/machines (76 machines today) by brand, model number or type, such as a light tower, mortar mixer, ride-on trowel, sweeper or trencher. Also answers "where can I buy a <model>": for each version of the machine the seller lists, it gives the seller's price (only where that version is sold online with a price), or says to ask for a quote or that it is no longer available, with the buy or quote link to the seller. Returns the versions, how many parts, kits and service lines the machine has, and the page link. Use the machine id it returns with machine_p
