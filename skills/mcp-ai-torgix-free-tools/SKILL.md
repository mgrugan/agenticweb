# Torgix Free Equipment Tools

Free equipment tools: cost per hour, repair vs replace, compliance, VIN, recalls, manuals.

Hosted MCP server `https://mcp.torgix.ai/mcp`, listed in the official MCP registry as `ai.torgix/free-tools`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a machine** (`tools.free_tools_find_machine.search`): Finds a machine that has a page at torgix.ai/machines (38 machines today) by brand, model number or type, such as a light tower, mortar mixer, ride-on trowel, sweeper or trencher. Returns its versions, how many parts, kits and service lines it has, and the page link. Use the machine id it returns with machine_parts and machine_maintenance. If the machine has no page yet, the answer says so, names close machines that do, and adds what Discount Equipment lists under that model number.
