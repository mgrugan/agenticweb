# FindCare

Free, sourced facts on US clinics for patients, care navigators and AI assistants.

Hosted MCP server `https://findcare.care/mcp`, listed in the official MCP registry as `care.findcare/findcare`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search clinics** (`tools.findcare_search.search`): Search FindCare, a free directory of US clinics for people with Medicaid, Medicare or no insurance: community health centers, surgery centers, rural health clinics, Title X family planning clinics, specialty and primary care practices, urgent care centers, and Indian Health Service, tribal and urban Indian clinics. Takes plain words, such as "pediatrician that takes Medicaid near Lilburn, GA", "cardiologist near 73013", "sliding fee clinic 30047" or "community health centers in Texas", and reads a place (a 5-digit ZIP code, a town with its state, or a whole state), a kind of care, a way to pay
