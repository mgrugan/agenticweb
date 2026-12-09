# Visa Watcher

Live US visa appointment availability in Brazil, Colombia and Mexico: earliest dates, wait times

Hosted MCP server `https://myvisawatcher.com/api/mcp`, listed in the official MCP registry as `com.myvisawatcher/visa-watcher`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Visa appointment availability** (`tools.visa_watcher_get_visa_appointment_availab.get`): Open US visa appointment dates right now in Brazil, Colombia or Mexico ("tem vaga para o visto americano?", "¿hay citas para la visa americana?"): the earliest date per consulate city and how many dates are listed, as last seen on the official site. city: any covered city (it sets the country): Brazil: São Paulo, Rio de Janeiro, Brasília, Recife, Porto Alegre; Colombia: Bogotá; Mexico: Ciudad de México, Guadalajara, Monterrey, Tijuana, Ciudad Juárez, Hermosillo, Matamoros, Mérida, Nogales, Nuevo Laredo. Empty for every city of the country. country: 'br' (default), 'co' or 'mx'. kind: 'intervie
- **When new visa appointment dates appear** (`tools.visa_watcher_get_new_dates_patterns.get`): When new US visa appointment dates appear in Brazil, Colombia or Mexico and how long they stay open: busiest hours and weekdays (the country's local time), how long a date stays open, how far ahead new dates are (the last 30 days), and how long dates nearer than the rest of the calendar stayed open (the last 7 days), for one city or every city of a country. city: any covered city (it sets the country); country: 'br' (default), 'co' or 'mx'. Use for "que horas abrem vagas?", "¿a qué hora salen citas?", "when should I check?" or "how fast do dates go?".
- **How Visa Watcher works** (`tools.visa_watcher_how_visa_watcher_works.get`): What Visa Watcher is: who it is for, how it books a US visa interview in Brazil, Colombia or Mexico, the price and the refund guarantee. Use when someone asks for help getting (or moving up) a US visa appointment in one of those countries. country: 'br', 'co' or 'mx' for one country; empty for all three.
