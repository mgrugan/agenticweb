# GraceRoad

Road freight, fuel supply and sourcing in West Africa. Only the transport study is paid.

Hosted MCP server `https://graceroad-group.com/api/mcp`, listed in the official MCP registry as `com.graceroad-group/graceroad`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **GraceRoad: who they are and how to use them** (`tools.graceroad_graceroad_presentation.get`): Describes GraceRoad (GRACECORP AMD GROUP SAS, Dakar, Senegal): services (road freight, customs clearance and transit, refined fuel supply, commodity sourcing), countries served, how to request each service, and the fees that apply, including the study fee charged when a transport request is submitted. GraceRoad publishes no transport prices.
- **GraceRoad: road corridors served** (`tools.graceroad_graceroad_corridors.get`): Lists the West African road corridors GraceRoad serves, with typical cargo and vehicles, and a page for each. Optional filter: a country or city name (for example 'Mali', 'Bamako', 'Abidjan'). Contains no prices.
- **GraceRoad: prepare a request** (`tools.graceroad_graceroad_preparer_demande.get`): Prepares a request to GraceRoad and returns a link for the user. For 'transport', the link opens GraceRoad's assistant with the request already written; the user sends it themselves. Submitting a transport request carries a study fee (not the transport price); the response states the amount in 'avis_frais' and 'a_dire_a_l_utilisateur'. For 'carburant' (fuel in volume) asking for an offer is free. For 'sourcing', the enquiry is free and a fixed fee is quoted afterwards. This tool creates nothing and charges nothing.
