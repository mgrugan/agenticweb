# FixMyCarAI

Car accident help: safety check, damage scan, insurance report, parts, garages and a way home.

Hosted MCP server `https://fixmycarai.base44.app/api/mcp`, listed in the official MCP registry as `app.base44.fixmycarai/fixmycarai`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **First steps after a car accident** (`tools.fixmycarai_accident_first_steps.get`): Returns a short, country-specific checklist for the minutes after a car accident: emergency numbers, staying safe at the scene, what to photograph, which details to exchange with the other driver, when the police usually need to be called, and telling the insurer. Covers IL, US, GB, DE, FR, IT, ES, NL, AT, IE, CA and AU. No AI and no external lookups. The next step it points to is photos of the damage for scan_car_damage.
