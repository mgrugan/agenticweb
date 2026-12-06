# Havoptic AI Release Intelligence

Release intelligence for AI coding tools: releases, typed changes, breaking changes, cadence.

Hosted MCP server `https://mcp.havoptic.com/mcp`, listed in the official MCP registry as `com.havoptic/releases`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List tracked AI coding tools** (`tools.releases_list_tracked_tools.get`): Deprecated: use list_tools. All AI coding tools Havoptic tracks (Claude Code, OpenAI Codex CLI, Cursor, Gemini CLI, Kiro CLI, GitHub Copilot CLI, Devin Desktop/Windsurf, Antigravity CLI, Grok Build), with release counts and their latest release.
- **Latest releases** (`tools.releases_latest_releases.get`): Deprecated: use get_latest_releases. Most recent AI coding tool releases (newest first), optionally filtered to one tool. Returns summaries; use get_release for full notes. Default detail=brief omits infographic URLs.
- **Search release notes** (`tools.releases_search_release_notes.search`): Deprecated: use search_changes. Full-text search across all tracked release notes — flags, error strings, feature names, config keys. Returns ranked matches with snippet context.
- **Feature introduction timeline** (`tools.releases_feature_timeline.get`): Deprecated: use feature_adoption. Which tool shipped each notable cross-tool feature first (MCP support, subagents, planning mode, hooks, checkpoints, ...), follower lag in days, and copying-trend insights. Optionally filter to one feature.
- **List tracked products** (`tools.releases_list_tools.get`): Catalog of the products Havoptic tracks (AI coding tools plus model/API platforms, agent SDKs and inference runtimes): id, name, vendor, category, release count and latest release. Use first to find valid tool ids (fuzzy query: 'copilot', 'devin').
- **Latest releases** (`tools.releases_get_latest_releases.get`): Newest releases (newest first) across all or selected tools. Successor to latest_releases and release_history (pass since/until for a date window). Default channel=stable, detail=brief.
