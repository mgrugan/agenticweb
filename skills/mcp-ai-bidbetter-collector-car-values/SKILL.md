# BidBetter collector-car values

Collector-car values from completed auction sales: median, 25th-75th band and sale count by model.

Hosted MCP server `https://bidbetter.ai/api/mcp`, listed in the official MCP registry as `ai.bidbetter/collector-car-values`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Value a collector-car model** (`tools.collector_car_values_value_model.get`): Median, 25th-75th percentile band and sale count for a specific collector-car model and year range, from completed auction sales. Use for questions like 'what is a 1989 Porsche 911 worth' or 'how much is a 1969 Corvette C3'. Returns one sentence you can quote plus the numbers behind it, with an as-of date and a link to the method. It covers a model and year range, not one individual car.
- **List models with a published value** (`tools.collector_car_values_list_models.get`): Every collector-car model BidBetter publishes a value for, with its median, band, sale count and page URL. Call this first when you are unsure whether BidBetter covers a car, rather than calling value_model and guessing.
