# Argento

Live data for Argentines abroad: flights home, events, places, products and consulates.

Hosted MCP server `https://argento.profblu.com/mcp`, listed in the official MCP registry as `com.profblu.argento/argento`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Argento cities** (`data.argento_list_cities.get`): Lists the cities Argento covers (Argentine community guides abroad) with country, time zone, current local time, airports and the canonical page of each city. Optionally filter by country (ISO code like ES or name). Responds in the requested language (lang: es, en, it).
- **List Argentine events in a city** (`data.argento_list_events.get`): Upcoming Argentine events in a city abroad (concerts, peñas, folk and tango nights, theatre, comedy, talks, football screenings, festivals), with local time and Buenos Aires time, venue and address, and the Argento page of each event. Filter with a date range. Responds in the requested language (lang: es, en, it); event titles come as published.
- **Find Argentine places in a city** (`data.argento_find_argentine_places.search`): Argentine businesses in a city abroad: parrillas and restaurants, cafés, bakeries (medialunas, facturas), grocery stores (almacén), bars, ice cream shops and cultural centres, nearest to the city centre first, with address, whether they are open now, phone, website, Instagram and the Argento page of each place. Filter by type, by a word in the name or address, or open now. Responds in the requested language (lang: es, en, it).
- **Argentine consulate procedures** (`data.argento_consulate_info.get`): The Argentine consulate that serves a city abroad (address, phone, email, website, opening hours) and how to do its procedures step by step: book an appointment, renew the national ID (DNI) and passport, vote from abroad, and register the citizenship of children born abroad. Each procedure includes the official source and the date it was reviewed. Responds in the requested language (lang: es, en, it); the steps come as published, in Spanish.
