# com.outliyr/agent-tools

Run the Energy Leak Quiz, match biohacking gear, and build a longevity stack. Free, no API key.

Hosted MCP server `https://longevity-stack-mcp.outliyr.com/mcp`, listed in the official MCP registry as `com.outliyr/agent-tools`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Biological Age Calculator Questions** (`developer.agent_tools_bio_age_list_questions.get`): List the Biological Age Calculator question keys, prompts, choices, and numeric ranges needed to call bio_age_score.
- **Search Peptide Intelligence** (`developer.agent_tools_peptide_search.search`): Search Outliyr's public peptide database, including regulatory status, primary sources, research-community signals, and source-attributed dosing or preparation details.
- **Supplement Finder: Build Plan** (`developer.agent_tools_supplement_finder_build_plan.search`): Build a personalized supplement plan using the deterministic Supplement Finder engine. Stateless; health inputs are never logged or stored.
- **Search Austin Health & Wellness Events** (`developer.agent_tools_austin_events_search.search`): Search upcoming Austin, Texas health, biohacking, fitness, and community events from outliyr.com/apps/austin-events/.
- **BioEnergetic Snapshot Questions** (`developer.agent_tools_bioenergetic_snapshot_questi.get`): Fetch the public BioEnergetic Baseline / HAQ Snapshot v2 question configuration.
