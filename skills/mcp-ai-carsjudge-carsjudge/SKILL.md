# CarsJudge: used car checks

VIN decode, car from number plate, model problems and recalls, vehicle history (US, Canada, EU)

Hosted MCP server `https://carsjudge.ai/mcp`, listed in the official MCP registry as `ai.carsjudge/carsjudge`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Known problems, years to avoid and recalls (free)** (`tools.carsjudge_model_insights.get`): CarsJudge's verdict on a car model and year: reliability score, common problems, years to avoid, pros and cons, yearly maintenance estimate, plus the US recall list. Useful when a person is choosing or buying a car, has a problem or warning light on their car and wants to know if it is a known issue, or asks whether a model is reliable. Takes make, model and year, or a VIN. Free.
- **What a history report covers and costs** (`tools.carsjudge_report_coverage.get`): What a CarsJudge vehicle history report contains for this car (United States, Canada, Europe), what it does not cover, and what it costs (EUR, USD, CAD, GBP or PLN). Useful when a person asks what a history report contains or costs.
