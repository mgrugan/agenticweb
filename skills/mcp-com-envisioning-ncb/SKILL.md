# National Capability Benchmark

Country capability scores with their confidence, for 135 countries and nine dimensions. Read-only.

Hosted MCP server `https://ncb.envisioning.com/mcp`, listed in the official MCP registry as `com.envisioning/ncb`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the nine dimensions** (`tools.ncb_list_dimensions.get`): The nine capability dimensions, the question each one answers, and how many indicators each has: scored, declared gaps, rejected, and conditions published beside it. Also the dataset version and the quoting contract. Start here.
- **Search the indicator registry** (`tools.ncb_search_indicators.search`): Search the registry of indicators by words in the name or definition, and filter by dimension or status: scored, gap (no adequate dataset yet), rejected (a dataset exists and the project disqualified it) or condition (published beside a dimension, never scored).
- **Read a known limit** (`tools.ncb_get_limit.get`): Read one known limit by id (A1, A2, ...): a place where the model produces a number that is wrong about the world. get_country lists the ids that apply to each score. Without an id, lists every limit with the dimensions and countries it covers.
