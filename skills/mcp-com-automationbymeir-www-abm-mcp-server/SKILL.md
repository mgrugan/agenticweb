# ABM — Automation by Meir

Fixed-price AI agents & ERP automation tiers, case studies, and live Google Meet booking.

Hosted MCP server `https://www.automationbymeir.com/api/v1/mcp`, listed in the official MCP registry as `com.automationbymeir.www/abm-mcp-server`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get ABM Services & Fixed-Price Packages** (`shopping.abm_mcp_server_get_services_and_pricing.get`): Retrieve Automation by Meir (ABM) capabilities, fixed-price USD packages (Basic US$300, Standard US$900, Premium US$1,500), delivery timelines, 14-day warranty, and contact details.
- **Search ABM Production Case Studies** (`shopping.abm_mcp_server_get_case_studies.get`): List verified AI, ERP, Power Automate, and data pipeline production systems delivered by Automation by Meir, optionally filtered by keyword.
- **List Available 30-Minute Consultation Slots** (`shopping.abm_mcp_server_list_consultation_slots.get`): Fetch real-time open 30-minute consultation slots for the next 7 days from Meir Horwitz's Google Calendar.
