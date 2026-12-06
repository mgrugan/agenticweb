# Lie Detector Test

Find polygraph (lie detector) offices, pricing and service info across the US, Canada and the UK.

Hosted MCP server `https://liedetectortest.com/wp-json/ldt-mcp/v1/mcp`, listed in the official MCP registry as `com.liedetectortest/lie-detector-test`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find test offices** (`search.lie_detector_test_find_offices.search`): Find lie detector (polygraph) test offices near a place. Search by city, state/region, or country (United States, Canada, or United Kingdom). Returns each matching office with its address, all-inclusive prices, and a booking link.
- **Get pricing** (`search.lie_detector_test_get_pricing.get`): Get polygraph examination pricing for a location. Returns the all-inclusive price tiers (single person, couple/two-person total, and group per-examinee) and how payment works: there is no booking fee and nothing is paid online or to LieDetectorTest.com — the client pays the examiner directly once the examiner accepts the case.
- **Service information** (`search.lie_detector_test_get_service_info.get`): Get general information about the lie detector test service: what is offered, how booking works, how payment works, the service area, and what happens after booking. Takes no arguments.
