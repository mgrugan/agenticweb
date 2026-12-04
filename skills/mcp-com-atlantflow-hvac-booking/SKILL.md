# AtlantFlow AC & Heat

HVAC facts, service-area check, cost ranges and callback booking for AtlantFlow, Boca Raton FL.

Hosted MCP server `https://mcp.atlantflow.com/mcp`, listed in the official MCP registry as `com.atlantflow/hvac-booking`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get company info** (`tools.hvac_booking_get_company_info.get`): Basic facts about AtlantFlow AC & Heat: legal and trade name, Florida license, founding year, address, phone, email, website, brands serviced, certifications. Use for 'who are they / how do I contact them / are they licensed'.
- **List HVAC services** (`tools.hvac_booking_get_services.get`): List the HVAC services AtlantFlow offers (AC repair, replacement, maintenance plan, heating, mini-splits, thermostats, indoor air quality, commercial HVAC and refrigeration, emergency service) with a short description and page URL for each.
- **Check service area by ZIP** (`tools.hvac_booking_check_service_area.get`): Check whether AtlantFlow serves a location. Returns status 'served' (primary service area), 'ask' (listed or nearby but availability must be confirmed by phone) or 'not_served' (outside Palm Beach, Broward and Miami-Dade). Give a ZIP whenever possible.
- **Get hours and emergency availability** (`tools.hvac_booking_get_hours_and_emergency.get`): AtlantFlow's hours: whether regular service hours are open at a given moment (default now), whether the $149 emergency call fee applies at that time, and the rules for Sundays and nights. Calls are answered 24/7.
- **Get published prices and cost statistics** (`tools.hvac_booking_get_pricing.get`): Published AtlantFlow prices (diagnostic, emergency call fee, tune-up, maintenance plan, financing) plus historical invoice statistics by job type (median and middle-half range, number of jobs). Only groups with 20+ jobs are published; no per-city prices. Statistics describe past invoices, not a quote.
- **Get maintenance plan and financing** (`tools.hvac_booking_get_membership_and_financing.get`): AtlantFlow's maintenance plan (single plan, $200/year per system, two visits a year), the single-visit tune-up ($149), and financing (from $89/month, $0 down on approved credit), plus the warranty rules.
