# FindCare

Free, sourced facts on US clinics for patients, care navigators and AI assistants.

Hosted MCP server `https://findcare.care/mcp`, listed in the official MCP registry as `care.findcare/findcare`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search clinics** (`tools.findcare_search.search`): Search FindCare, a free directory of US clinics for people with Medicaid, Medicare or no insurance: community health centers, surgery centers, rural health clinics, Title X family planning clinics, and specialty and primary care practices. Takes plain words, such as "dentist that takes Medicaid near Lilburn, GA", "psychiatrist near 73013" or "sliding fee clinic 30047", and reads a place (a 5-digit ZIP code, or a town with its state), a kind of care, a way to pay (Medicaid, Medicare, no insurance, or an insurance company), a type of clinic, a language and open hours. A clinic's name works too. 
