# PermitSnag

Permits and campgrounds in the US, Canada, NZ and Australia: rules, dates, openings and alerts.

Hosted MCP server `https://api.permitsnag.com/mcp`, listed in the official MCP registry as `com.permitsnag/permits`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search backcountry and wilderness permits** (`tools.permits_search_permits.search`): Find backcountry and wilderness permits in the US, Canada, New Zealand and Australia by name, park, trail or area, for hikes, Great Walks, climbs, river and canoe trips and overnight trips in national, state and provincial parks. Use this when someone asks how to get a permit or which permit a trip needs. Returns up to 10 permits with their PermitSnag page and whether PermitSnag scans them for cancellation openings. It does not check dates; use check_availability for that, and get_permit_details for the rules of one permit. An opening alert is set up with create_alert.
- **Search campgrounds** (`tools.permits_search_campgrounds.search`): Find campgrounds in the US, Canada, New Zealand and Australia by name, area, state or province, across Recreation.gov, state and provincial park and national park booking systems. Use this when someone wants a place to camp or asks about a specific campground. Returns up to 10 campgrounds with their PermitSnag page, their booking system, and whether PermitSnag can send an alert when a site opens. It does not check dates; use check_availability for that. An opening alert is set up with create_alert.
