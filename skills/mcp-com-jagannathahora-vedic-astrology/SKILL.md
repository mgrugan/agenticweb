# Jagannatha Hora — Vedic Astrology (Jyotish, Kundli, Horoscope, Panchang)

Vedic astrology (Jyotish): birth charts, divisional charts, dashas, yogas, transits, panchang

Hosted MCP server `https://jagannatha-hora-359167915530.europe-west1.run.app/mcp`, listed in the official MCP registry as `com.jagannathahora/vedic-astrology`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Divisional Charts — Catalog** (`tools.vedic_astrology_list_divisional_charts.get`): List the 23 divisional (varga) charts available via 'get_divisional_chart'. Returns, for each chart, the 'request_as' value to pass as the 'varga' argument (e.g. 'D-9'), its 'name' (e.g. Navamsa) and 'purpose' (what life area it analyses — marriage, career, children, etc.). Use this to choose the right chart for a question, then call 'get_divisional_chart' with that varga. Takes no birth details. Data only — no interpretation is included.
