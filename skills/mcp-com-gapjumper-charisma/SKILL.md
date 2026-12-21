# Gapjumper Charisma

Charisma VST synth: 13 tools for manuals, 1,196 params, 1,000 presets, patches & .dawproject.

Hosted MCP server `https://gapjumper.com/api/mcp`, listed in the official MCP registry as `com.gapjumper/charisma`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get Charisma Synth Guide** (`tools.charisma_get_synth_guide.get`): Retrieve Charisma's concise architectural and workflow reference by topic. Call with topic='overview' first if unfamiliar with Charisma's 6 engines (incl. 256-Partial Stereo Additive), flagship dual filters, 13-stage FX (incl. Stage 13 Tape Transport), 12-voice drums (85 models incl. 256-Partial Additive Drums), true-stereo staging, UI layout, or .dawproject workflow.
- **Search Charisma Manuals** (`tools.charisma_search_manual.search`): Search Charisma's complete Musician's User Guide and Reference Manual (Chapters 1-11, 15, 16) with weighted BM25 ranking. Returns citations with exact gapjumper.com/guide#anchor URLs, PDF page numbers, line ranges, snippets, and verified GUI screenshot URLs. Follow up with read_manual(source, start_line, end_line) when you need full verbatim prose.
- **Read Manual Line Range** (`tools.charisma_read_manual.get`): Read a verbatim bounded line range (up to 120 lines per call) from Charisma's User Guide or Reference Manual using source and line numbers returned by search_manual.
- **Describe APVTS Parameters** (`tools.charisma_describe_params.get`): Query authoritative metadata across all 1,297 Charisma APVTS parameters: exact canonical IDs, display names, subsystems, types, min/max ranges, defaults, choice strings, skew, VST3 parameterIDs, and Tier-3 ergonomics flags. Always verify parameter IDs here before calling build_preset or build_dawproject.
- **Search 1,044 Factory Presets** (`tools.charisma_search_presets.search`): Browse and filter all 1,044 Charisma factory presets across 20 categories with relevance + multi-engine/bank-quartile diversity ranking, objective measured acoustic profiles (brightness, envelope, stereo, ambience, featured Top Picks), and lightweight metadata (index, name, category, description, engines, instrument type, physical model, spotlight order, acoustic summary). Use get_preset(index) to inspect a specific preset's parameter values.
