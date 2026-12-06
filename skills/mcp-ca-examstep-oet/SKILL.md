# ExamStep OET prep

OET facts for the 12 professions: score requirements, 0-500 grade conversion, test format, prices.

Hosted MCP server `https://examstep.ca/mcp`, listed in the official MCP registry as `ca.examstep/oet`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **The 12 OET professions** (`tools.oet_list_oet_professions.get`): List OET's 12 professions with what the Writing letter and the Speaking role-plays involve for each, and the ExamStep practice page for each. Listening and Reading are the same for every profession.
- **OET minimums by regulator** (`tools.oet_get_oet_score_requirements.get`): The OET scores regulators ask for (UK, Ireland, Australia, New Zealand, Canada) for one profession, each with its official source URL and the date checked. Omit profession for all twelve.
- **OET score to grade** (`tools.oet_oet_score_to_grade.get`): Convert an OET sub-test score (0–500, steps of 10) to its letter grade (A, B, C+, C, D, E). With no score, returns the whole grade table.
- **How the OET works** (`tools.oet_get_oet_test_format.get`): The OET format in eight short chapters (what OET is, Listening, Reading, Writing, Speaking, scores, who accepts it, test day), each with official oet.com sources.
- **ExamStep OET prices** (`tools.oet_get_oet_prices_and_free_offe.get`): ExamStep's OET practice passes in Canadian dollars (one-time payment, no auto-renew; each pass is for one profession) and what a free account includes. Read live from the site's catalogue.
