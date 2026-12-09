# Bimba Santa Teresa Ride Information

Public Bimba e-bike and scooter prices, parking and ride instructions for Santa Teresa, Costa Rica.

Hosted MCP server `https://gobimba.com/mcp/`, listed in the official MCP registry as `com.gobimba/ride-information`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_bimba_service** (`tools.ride_information_get_bimba_service.get`): Use when a traveler asks what Bimba is, where it operates or how to contact the local team. Returns the operator identity, Santa Teresa service area, rider eligibility, support contacts and official app download links. This public overview cannot check an account or live vehicle availability. Choose English or Spanish with language.
- **get_bimba_pricing** (`tools.ride_information_get_bimba_pricing.get`): Use when a traveler asks how much a Bimba ride or pass costs, or wants an estimate before opening the app. Returns published USD unlock and per-minute rates, the four passes, tax and authorization context, and an optional one-ride estimate. It does not charge or reserve; confirm final prices and availability in the Bimba app.
- **find_bimba_parking** (`tools.ride_information_find_bimba_parking.search`): Use when a traveler wants to find a published Bimba parking location by business name or near supplied coordinates. Returns matching station names, coordinates, map links and optional straight-line distances, with the published network count. It is not live vehicle inventory or road routing; confirm an eligible end point in the Bimba app.
- **get_bimba_ride_steps** (`tools.ride_information_get_bimba_ride_steps.get`): Use when a traveler needs first-ride instructions or help understanding the parking and ride-ending workflow. Returns the ordered steps for app download, account setup, vehicle inspection, QR unlocking, safe riding, parking and confirming End Ride, plus official sources. This tool explains the workflow; it never books, unlocks or ends a ride. Choose English or Spanish with language.
