# Performance Atlas

Acting direction for AI video and voice: state-based behaviour kits and a free prompt linter.

Hosted MCP server `https://creatinginai.com/agents/mcp`, listed in the official MCP registry as `com.creatinginai/performance-atlas`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Lint acting direction** (`media.performance_atlas_atlas_lint.get`): Check an acting paragraph or voice direction before spending credits: emotion labels, mugging, looks into the lens, quoted speech on hosts that block it, a tell bigger than the state allows, and the target's character cap. ok is true when there are no errors; each finding carries its fix. Free.
- **Search the atlas** (`media.performance_atlas_atlas_search.search`): Full-text search across behaviour cues, FACS action units, expressions, display strategies, emotions, situations, modifiers, model notes and targets. Search by emotion or situation; what comes back is behaviour. Free.
- **Target models** (`media.performance_atlas_atlas_targets.get`): The target models the atlas knows, with each prompt field's character cap and what the model needs. Pass a target id to atlas_kit, atlas_draft and atlas_lint. Free.
