# ChinaMedsCheck — China Customs GACC Medication Legality & Airport Red-Channel Engine

Screen 38 medications against China Customs GACC rules, CAAC limits & airport desks.

Hosted MCP server `https://chinamedscheck.com/api/mcp`, listed in the official MCP registry as `com.chinamedscheck/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **China Customs GACC Narcotic & Psychotropic Drug Border Screener** (`travel.mcp_screen_medication_gacc_custo.get`): Match prescription brands, active ingredients, CAS numbers, RxNorm CUIs, Chinese names, or Russian/Japanese/Korean/Vietnamese aliases against 38 regulated entries under GACC Decree 442.
- **CAAC Aviation Carry-On Syringes, Auto-Injectors & Cold-Chain Gate** (`travel.mcp_evaluate_caac_cabin_sharps_a.get`): Inspect Civil Aviation Administration of China cabin rules for insulin pens, EpiPen auto-injectors, medical needles, refrigerated cold packs, and doctor certificate requirements.
- **In-China Hospital Refill Viability & Specialist Clinic Advisor** (`travel.mcp_check_china_hospital_refill.get`): Determine if a foreign prescription can be legally re-prescribed inside Chinese Tier-3 hospitals or expat clinics, listing required department specialists, max refill days, and documentation.
