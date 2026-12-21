# Iamvo · Worldwide Pet Care Exchange

Swap pet care worldwide for free. Plan dog walks, cat visits, day care and overnight stays.

Hosted MCP server `https://iamvo.com/api/mcp`, listed in the official MCP registry as `com.iamvo/pet-care`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Explore local pet care options** (`tools.pet_care_iamvo_care_area.get`): Get links to request or offer free pet care in any city worldwide. Pass city, country and preferred language. Local guides are optional. No private profiles or live availability.
- **Plan a free pet care swap** (`tools.pet_care_iamvo_care_plan.get`): Prepare a free pet sitting exchange worldwide. Plan dog walks, cat visits, day care or overnight stays. Send the city and country separately, e.g. Montréal, CA. Supply only known fields. One visit is one day. Returns missing fields or a plan_url for review. No reservation.
