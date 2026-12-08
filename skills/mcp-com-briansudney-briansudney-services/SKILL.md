# com.briansudney/briansudney-services

Brian Sudney services (Gab-E Holdings, LLC): answers from the published facts, plus booking links.

Hosted MCP server `https://briansudney.com/mcp`, listed in the official MCP registry as `com.briansudney/briansudney-services`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Brian Sudney's services** (`tools.briansudney_services_list_services.get`): Lists the services offered by Brian Sudney (Gab-E Holdings, LLC) with prices, from the published facts file. An optional query filters the list by the same signal matching check_fit uses.
- **Get one service in detail** (`tools.briansudney_services_get_service.get`): Returns the full published facts for one service, including its boundary line where it has one.
- **Get the booking link for a service** (`tools.briansudney_services_get_booking_link.get`): Returns the official door for a service: the payment link where the service has one, or the tagged site link and contact door where it does not. Accepts one service_id, a list of service_ids for bulk retrieval, or no id at all to return the doors for every published service. This endpoint routes only; it books nothing and takes no payment.
