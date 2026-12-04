# HACCP Bulgaria

HACCP food-safety systems for food businesses in Bulgaria: modules, price and an order draft.

Hosted MCP server `https://haccpbulgaria.com/mcp`, listed in the official MCP registry as `com.haccpbulgaria/haccp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **HACCP questionnaire options** (`shopping.haccp_haccp_options.get`): Lists every allowed answer of the HACCP Bulgaria questionnaire (facility types with prices, rooms, work steps, food groups). Call it first and use only these exact Bulgarian values in haccp_check and haccp_prepare_order.
