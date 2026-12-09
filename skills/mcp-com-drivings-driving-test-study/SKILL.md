# Drivings

Published driving guides, source-backed UK and US test-centre search, and study-plan previews.

Hosted MCP server `https://mcp.drivings.com/mcp`, listed in the official MCP registry as `com.drivings/driving-test-study`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search published driving guides** (`search.driving_test_study_search_driving_guides.search`): Search published Drivings guides by topic or question. Returns concise metadata, update dates and canonical URLs; it does not access private learner data.
- **List Drivings study options** (`search.driving_test_study_list_study_options.get`): List the study courses Drivings publishes for the UK or US. Returns canonical pages and a confirmation-required onboarding browser handoff; it does not start or save onboarding.
- **Find verified driving test centres** (`search.driving_test_study_find_test_centres.search`): Search the source-backed UK or US test-centre directory by name, locality, address, postcode/ZIP, alias or identifier. Returns evidence and optional confirmation-required official browser handoffs. Never books or changes a test.
- **Build a study-plan preview** (`search.driving_test_study_build_study_plan_preview.get`): Compute a deterministic, bounded study schedule. The preview is not saved and does not create an account, learner session, purchase or message.
