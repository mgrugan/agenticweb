# Coding Agent Changelog Check

Check removed, renamed and changed flags in Claude Code, Codex CLI and Gemini CLI before using them.

Hosted MCP server `https://opencurrent.ai/mcp/changes`, listed in the official MCP registry as `ai.opencurrent/dev-tool-changes`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check a flag or command against recent changes** (`developer.dev_tool_changes_check_usage.get`): Search the official changelog of a coding-agent CLI for a flag, command or setting (e.g. '--full-auto', 'claude -p', 'permission mode'). Returns `known` (verified usage changes, incl. ones not in recent release notes) and `hits` (matching changelog entries, newest first; breaking=true marks removals, renames and default changes). Empty results mean no recorded change in the fetched history.
- **Recent changes of a coding-agent CLI** (`developer.dev_tool_changes_recent_changes.get`): Latest versions of a coding-agent CLI with their changelog items. Set breaking_only to see only removals, renames and default changes.
