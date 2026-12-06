# Valuein — SEC EDGAR Fundamentals & Smart-Money Data

Point-in-time, survivorship-free SEC EDGAR fundamentals + smart-money signals for AI agents.

Hosted MCP server `https://mcp.valuein.biz/mcp`, listed in the official MCP registry as `biz.valuein/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Point-in-Time Universe** (`data.mcp_get_pit_universe.get`): Who was in an index on `as_of_date`, survivorship-free (members on that date, including those delisted since). Use it for any past date; for current S&P 500 members use `search_companies`. To check one company pass its CIK, `index` and the date: present means member. Coverage: S&P 500 members on a date, including former members, from 1996 (reconstructed, incomplete before about 2007); Russell 1000 from 2000-10-02 and Russell 2000/3000 from 2001-04-02, from SEC filings only. Read each result's `note` (depth and gaps) before a backtest, and branch on `_meta.pit_safe` and each row's `confidence`.
- **Describe Data Schema** (`data.mcp_describe_schema.get`): The Valuein SEC data model: with no arguments, every table with a one-line description and its column count; with `table` (e.g. `fact`), that table's columns, types, primary keys and references. Use it to understand a table before reading it with another tool or `get_compute_ready_stream`. No data reads. Plan: every plan.
- **List Research Playbooks (SOPs)** (`data.mcp_list_sops.get`): List Valuein's research playbooks and skills: the tool order, the parallel steps and the output shape for one task each (research brief, screen and shortlist, forensic audit, capital-allocation review, survivorship-free backtest, smart-money brief and more). Call it first for a multi-step research request, then load one with `get_sop`. First-party Valuein content; no data reads. Plan: every plan.
