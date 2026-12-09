# Deadbolt

Check Supabase SQL for who can read and write each table: RLS gaps, open policies, grants, fix SQL.

Hosted MCP server `https://deadbolt.clawhard.com/mcp`, listed in the official MCP registry as `com.clawhard/deadbolt`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get the read-only SQL that snapshots a live Supabase database for Deadbolt** (`tools.deadbolt_deadbolt_catalog_query.search`): Use when you need to check a live Supabase project rather than migration files: returns a read-only SQL query that reads table RLS settings, grants for anon and authenticated, policies, SECURITY DEFINER functions and storage buckets (never row data) and returns one JSON value. Run it with the user's Supabase SQL Editor or a Supabase MCP execute_sql tool, then pass the JSON to deadbolt_check_supabase_access.
