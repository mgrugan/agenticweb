# Bidwell Health

Bidwell Health info: UTI, BV, yeast, ED, hair loss, cold sores and herpes care across 11 US states.

Hosted MCP server `https://tools.bidwellhealth.com/mcp`, listed in the official MCP registry as `com.bidwellhealth/connector`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Browse Bidwell services and states** (`tools.connector_list_care_options.get`): Read Bidwell Health’s public catalogue, including paused services. No personal information is needed.
- **Check public service availability** (`tools.connector_check_service_availability.get`): Check whether a listed Bidwell service is offered in a state. This checks service scope, not personal medical eligibility. Inputs are limited to service and state; symptoms and identifying information are not accepted.
- **Explain a service, options and common questions** (`tools.connector_get_service_details.get`): Read the current official service guide: who it serves, published medication options, preparation, pharmacy arrangements, limits, expected timelines and FAQs when published. General education only; no symptoms or personal details accepted. Returns sourced service details, not an individual treatment recommendation.
- **Explain the visit process and price** (`tools.connector_explain_visit.get`): Read the public visit fee, payment terms, clinician-review requirement and service limitations. Does not book a visit or recommend treatment.
- **Find the official service information page** (`tools.connector_get_service_page.get`): Return the official informational page for an available service and state. No intake is submitted and no personal information is carried in the link.
- **Read when online care is not appropriate** (`tools.connector_get_online_care_boundaries.get`): Read sourced general boundaries and emergency guidance for a service. No symptom questions or personal screening; this does not determine individual eligibility or safety. Excerpts are checked against the current website and fail closed if they change.
