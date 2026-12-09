# HazardPerceptionMock — UK DVSA & AU HPT Practice

Browse UK DVSA and AU NSW/VIC hazard clips and score reaction timestamps deterministically.

Hosted MCP server `https://hazardperceptionmock.com/api/mcp`, listed in the official MCP registry as `com.hazardperceptionmock/hazard-perception-practice`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List UK DVSA & AU HPT hazard perception scenarios** (`tools.hazard_perception_pr_list_hazard_perception_clips.get`): Return official UK DVSA / AU NSW / AU VIC simulator scoring rules and spoiler-free hazard perception clip summaries ordered by simulator mode.
