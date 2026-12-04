# FindCare

Free, sourced facts on US clinics for patients, care navigators and AI assistants.

Hosted MCP server `https://findcare.care/mcp`, listed in the official MCP registry as `care.findcare/findcare`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search clinics** (`tools.findcare_search.search`): Search FindCare, a free directory of US clinics for people with Medicaid, Medicare or no insurance: community health centers, Medicare-certified surgery centers and rural health clinics, and Title X family planning clinics. Takes plain words, such as "dentist that takes Medicaid near Lilburn, GA" or "sliding fee clinic 30047", and reads a place (a 5-digit ZIP code, or a town with its state), a kind of care, a way to pay (Medicaid, Medicare, no insurance, or an insurance company), a type of clinic, a language and open hours. A clinic's name works too. Returns up to 10 clinics as id, title and F
