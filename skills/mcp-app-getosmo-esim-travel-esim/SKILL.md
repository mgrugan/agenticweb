# OsmO Travel eSIM

Compare travel eSIM data plans for any trip, check phone eSIM support, estimate data, set up.

Hosted MCP server `https://esim.getosmo.app/mcp`, listed in the official MCP registry as `app.getosmo.esim/travel-esim`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Estimate trip data** (`travel.travel_esim_estimate_trip_data.get`): Use this when the user is unsure how much mobile data they need for a trip. Returns an estimate with its assumptions and sources.
- **Get eSIM setup steps** (`travel.travel_esim_get_esim_setup_steps.get`): Use this when the user needs to install, activate, top up or fix a travel eSIM on iPhone or Android, for example no internet after landing. Gives general phone steps and provider top-up steps where we have them; not provider account support.
- **Keep your number while abroad** (`travel.travel_esim_get_keep_your_number_guide.get`): Use this when the user asks whether they keep their phone number, WhatsApp, iMessage or bank text codes while using a travel eSIM, or how to set up two SIMs so they aren't charged for roaming data.
- **Before-you-fly checklist** (`travel.travel_esim_get_before_you_fly_checklist.get`): Use this when the user asks what to do before travelling so they have mobile data on arrival.
- **Show data estimate card** (`travel.travel_esim_show_data_estimate.get`): Shows a trip data estimate as an interactive card.
- **Show keep-your-number card** (`travel.travel_esim_show_keep_your_number.get`): Shows what keeps working on your home number while using a travel eSIM, as an interactive card.
