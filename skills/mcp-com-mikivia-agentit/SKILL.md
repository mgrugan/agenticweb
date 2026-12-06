# Mikivia Agentit

Mikivia Oy's AI agent for Finnish electrical and HVAC contractors: services, prices, booking prep.

Hosted MCP server `https://mikivia.com/mcp`, listed in the official MCP registry as `com.mikivia/agentit`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Listaa Mikivian palvelut** (`tools.agentit_list_services.get`): Listaa Mikivia Agentit -palvelut (pilotti, Perus, Plus, Agenttivalmis-lisäpalvelu) lyhyine kuvauksineen ja hintoineen. Vain luku.
- **Palvelun tiedot** (`tools.agentit_get_service_details.get`): Palauttaa yhden palvelun tarkat tiedot: sisältö, hinta, laskutus, toimitus, tietojenkäsittely (tallennus EU:ssa; kielimallin EU-käsittely ei vielä saatavilla). Vain luku.
- **Hinnat** (`tools.agentit_get_pricing.get`): Palauttaa hinnat euroina (kaikki palvelut tai yksi service_id). Ei ALV-riviä: Mikivia ei ole arvonlisäverovelvollinen (AVL 3 §). Vain luku.
- **Valmistele yhteydenotto** (`tools.agentit_prepare_booking.get`): Valmistelee yhteydenoton valmiiseen Mikivia Agentit -palveluun: palauttaa lomakelinkin, esitäytetyn viestin ja mailto-linkin. EI varaa, tee tilausta, veloita, tallenna eikä lähetä mitään; käyttäjä lähettää pyynnön itse. Älä syötä tähän henkilötietoja, joita käyttäjä ei ole halunnut jakaa.
