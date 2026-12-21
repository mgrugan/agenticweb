# Candle Night Piano

Check rates and live availability of pianist Litus Piano (Barcelona) and book with a SumUp deposit.

Hosted MCP server `https://mcp.candlenightpiano.com/mcp`, listed in the official MCP registry as `com.candlenightpiano/booking`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get artist info** (`media.booking_get_artist_info.get`): Biography, repertoire, occasions, coverage and official links of Litus Piano, the pianist behind Candle Night Piano.
- **Get photos and demo video** (`media.booking_get_media.get`): Photos of real Candle Night performances and of Litus, and a short demo video with sound, as public links from candlenightpiano.com (with captions and sizes). Use it when the client wants to see or hear what the show is like. Set include_images to also get the 3 featured photos inline.
- **List services and rates** (`media.booking_list_services_and_rates.get`): All services Litus offers with their prices (EUR, excluding VAT), what the client must provide, travel fees by zone, working hours, booking rules, deposit and cancellation policy.
- **Quote a performance** (`media.booking_quote_performance.get`): Exact price breakdown for a service: performance fee, travel fee for the zone, total excluding VAT, the 100 EUR deposit and the balance. Does not check availability or book anything.
