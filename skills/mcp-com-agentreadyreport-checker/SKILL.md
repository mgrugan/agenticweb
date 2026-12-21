# Agent Ready Report

Check if AI agents can find, read and use a website: a score out of 100 and a fix per failed check.

Hosted MCP server `https://agentreadyreport.com/mcp`, listed in the official MCP registry as `com.agentreadyreport/checker`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List the checks** (`search.checker_list_checks.get`): List every check the checker runs, with what it is for, how to pass it, its weight in the score, whether it is optional (counted only for some kinds of site), the kind of change it asks for and the address of its SKILL.md. Also returns the scoring rules.
