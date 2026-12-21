# Jenesis Travel

Bangkok boutique planner: live Thailand journeys, prices, FAQs, and enquiry handoff.

Hosted MCP server `https://jenesistravel.com/mcp`, listed in the official MCP registry as `com.jenesistravel/travel`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Jenesis Travel company facts** (`travel.travel_get_company.get`): Company facts for Jenesis Travel: licence, contact, WhatsApp, services (private journeys, residences, group programmes, private transport), enquiry-led model. Call this first. If the user wants a real person, share the WhatsApp URL.
- **List Jenesis journeys** (`travel.travel_list_journeys.get`): List published Jenesis journeys, residences, group programmes, and packages (including Phuket Fit). Live CMS data. Enquiry-led — not a booking inventory.
- **List Jenesis FAQs** (`travel.travel_list_faqs.get`): Published FAQs from the Jenesis CMS, optionally filtered by pillar or search text.
- **List Jenesis private transport** (`travel.travel_list_transport.get`): Private transport in Thailand from Jenesis Travel: airport transfers, city-to-city transfers, car with driver by the day, and group/event transport. Returns published fixed prices (per vehicle, THB), the fleet with seats and luggage, drive times for popular routes, inclusions, and FAQs. Use for any transfer, driver, car or van question. To request one, use start_enquiry with enquiryType "transport".
