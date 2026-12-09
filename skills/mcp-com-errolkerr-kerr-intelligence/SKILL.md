# Kerr Intelligence

Free Sierra Nevada weather: Kerr Blend forecasts, storms, snow, ski days and I-80 Donner Pass calls

Hosted MCP server `https://errolkerr.com/mcp`, listed in the official MCP registry as `com.errolkerr/kerr-intelligence`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List served locations** (`travel.kerr_intelligence_list_locations.get`): Pick first when you are not sure a place is served. Returns the 14 served Sierra locations (id, name, lat/lon, elevation in ft, endpoints served, has_saved_forecast, accepted aliases), the served ZIP codes and the places that are not served. Covers Truckee, Lake Tahoe (Tahoe City), Donner Summit and I-80, Palisades Tahoe (Olympic Valley), Alpine Meadows, Northstar, Sugar Bowl and Reno in the Sierra Nevada. No parameters. A location with has_saved_forecast false answers unavailable until a new forecast is saved.
