# esimgomobile — Travel eSIM Tools

Travel eSIM plan catalog, coverage and trip-planning tools for agents and developers.

Hosted MCP server `https://mcp.esimgomobile.com/mcp`, listed in the official MCP registry as `com.esimgomobile/esimgomobile`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Low-Data Forecast** (`travel.esimgomobile_forecast_data_threshold.get`): Matches the free website forecast: estimates when a usage threshold is reached from plan size, usage profile and days elapsed. Does not set alerts, monitor an account, or read carrier usage.
- **Sample eSIM Library** (`travel.esimgomobile_list_sample_esims.get`): Matches the free website sample preview. Returns explicitly fictional example profiles, never your real eSIMs or account balances. No account connection.
- **Speed Test** (`travel.esimgomobile_run_speed_test.get`): Opens a website speed-test handoff. No speed is measured in this chat or by this MCP call. Open https://esimgomobile.com/tools/run-speed-test/ on the device you want to check.
- **What's My IP** (`travel.esimgomobile_get_public_ip.get`): Returns the IP address of the caller or connector reaching this server. An AI client may call from its own server, so this is not proof of the user device public IP. For a device-side lookup open the website tool.
- **Am I Roaming?** (`travel.esimgomobile_check_roaming_status.get`): Compares entered countries using country names and ISO codes, with conditional official roaming guidance. Does not detect the registered network, verify plan eligibility, establish eSIM coverage or guarantee charges.
- **Captive Portal / Public Wi-Fi Detector** (`travel.esimgomobile_detect_captive_portal.get`): Use when the user is on hotel/airport/cafe Wi-Fi and suspects a login page is blocking them. Gives a step-by-step guided check — no automatic probing.
