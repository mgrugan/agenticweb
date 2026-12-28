# FetchData

Cited reference data for agents: US geography, Congress, ISO codes, sports, OSHA, and more.

Hosted MCP server `https://fetchdata.com/mcp`, listed in the official MCP registry as `com.fetchdata/fetchdata`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List datasets** (`data.fetchdata_list_datasets.get`): List available reference datasets with their slug, title, description, category, where they apply, who publishes them, version, and record count, optionally filtered. The sports leagues' datasets also say which part of the league they cover. Start here to discover what data exists.
- **Get the sky** (`data.fetchdata_get_sky.get`): Return what is in the sky from a place on Earth at a moment: whether it is day, twilight, or night; the Sun and Moon with their next rise and set times, and the Moon's phase and lit fraction; the planets Mercury to Neptune with brightness and constellation; and the named bright stars above the horizon, brightest first. Every body has an altitude (degrees above the horizon) and azimuth (degrees clockwise from north). Computed, not looked up, so any place and any time from 1900 to 2100 works. To show a person the same sky, call get_sky_chart for the picture, or link to meta.chart_png_url.
- **Draw the sky** (`data.fetchdata_get_sky_chart.get`): Return a picture of the sky from a place on Earth at a moment, as a PNG star chart: the whole sky above the horizon with the zenith at the center, north up, and east on the left, as when holding the chart overhead. Stars are sized by brightness and tinted by color, the brightest named, with the planets, the Moon at its phase, and the Sun. Use it to show a person the sky; call get_sky for the positions as numbers. The result also carries URLs of the same chart as PNG and SVG, to link or embed.
