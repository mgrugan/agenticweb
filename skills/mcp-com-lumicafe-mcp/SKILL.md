# Lumi

Lumi, café en Tijuana: horario, dirección, carta con precios en MXN, espacios y cómo reservar.

Hosted MCP server `https://lumicafe.com/mcp`, listed in the official MCP registry as `com.lumicafe/mcp`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Datos de Lumi** (`tools.mcp_get_business_info.get`): Lumi coffee shop (downtown Tijuana, Mexico) business details: address, map link, coordinates, opening hours, price range, amenities, services (dine-in, no drive-up orders, no delivery), Google rating, contact and social profiles. / Datos del negocio.
- **Horario de Lumi** (`tools.mcp_get_opening_hours.get`): Opening hours of Lumi by day of the week (24 h format, America/Tijuana time zone). / Horario por día.
- **Carta con precios** (`tools.mcp_get_menu.get`): Lumi menu with prices in Mexican pesos (MXN) by category and cup size: coffee bar, seasonal drinks, tonics, frappés, teas, sloshies, specialties, desserts and sandwiches. Optional category slug. / La carta con precios.
- **Buscar en la carta** (`tools.mcp_search_menu.search`): Search Lumi menu items by name or ingredient (accent-insensitive, all words must match), optionally only items with a price up to max_price MXN. / Busca productos de la carta.
- **Espacios y cómo reservar** (`tools.mcp_list_spaces.get`): Lumi spaces (free meeting room, work areas, private glass room, ~500 m² terrace) with highlights, page URLs and how to book them (WhatsApp, confirmed by a person; no booking API). / Espacios y reservación.
- **Preguntas frecuentes** (`tools.mcp_get_faq.get`): Lumi frequently asked questions with official answers (hours, location, parking, wifi, meeting room, pets, payment…). Optional words to filter. / Preguntas frecuentes.
