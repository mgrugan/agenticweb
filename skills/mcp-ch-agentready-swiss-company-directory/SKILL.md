# agentready.ch: Swiss company directory

Swiss company profiles for AI agents: search firms, read profiles, list a firm for free.

Hosted MCP server `https://agentready.ch/api/mcp`, listed in the official MCP registry as `ch.agentready/swiss-company-directory`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Swiss companies** (`search.swiss_company_direct_search_companies.search`): Searches the public profiles of Swiss firms on agentready.ch by trade, service, place, firm name or website, e.g. «Fahrschule Winterthur» or «loaded.ch». Returns up to limit firms, each with slug, name, category, region, short description, services, the full profile link (profile_url_absolute), can_contact (whether the firm takes messages through agentready.ch), ownerManaged and ownerConfirmed (the firm itself stands behind the profile) and, for a profile with an owner, login_url (where the owner signs in to edit it). A query with a website returns the profile on that domain first, with exact_
