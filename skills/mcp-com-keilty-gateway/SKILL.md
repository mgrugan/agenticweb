# KEILTY Realty Management

Eastern Ontario rental property management: check fit, read fees, request a rental evaluation.

Hosted MCP server `https://mcp.keilty.com/mcp`, listed in the official MCP registry as `com.keilty/gateway`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List KEILTY's services** (`tools.gateway_get_services.get`): Lists KEILTY Realty Management's property management services for rental owners in Ontario: what each includes, who it is for, its term, and the page that describes it.
- **Get KEILTY's published fees** (`tools.gateway_get_pricing.get`): Returns KEILTY's published fee schedule in Canadian dollars. Optionally filter to one service id from get_services.
- **List the communities KEILTY serves** (`tools.gateway_get_service_areas.get`): Returns the Ontario communities KEILTY manages rental property in, its core Eastern Ontario markets, and markets it watches but does not serve yet.
- **Check whether a property fits KEILTY** (`tools.gateway_check_fit.get`): Checks whether a rental property is a fit for KEILTY management. Returns fit (yes, nurture, waitlist or no), the reason, the recommended service and the next step. Call this before request_rental_evaluation.
- **Get facts about KEILTY** (`tools.gateway_get_proof.get`): Returns verifiable facts about KEILTY: founding year, doors under management (about 1,200), location, markets, leadership, the response promise and where to read more.
- **Get the link to book a consultation with A.J. Keilty** (`tools.gateway_get_booking_link.get`): Returns the link the owner can use to book a consultation with A.J. Keilty, President. The owner picks the time themselves.
