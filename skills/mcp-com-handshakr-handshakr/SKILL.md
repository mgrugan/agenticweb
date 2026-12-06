# Handshakr

Read-only search of Handshakr's register of B2B suppliers, a record built for AI buying agents.

Hosted MCP server `https://hxshsvkjtvcvmqevguuz.supabase.co/functions/v1/mcp`, listed in the official MCP registry as `com.handshakr/handshakr`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search sellers** (`search.handshakr_search_sellers.search`): Search the Handshakr suppliers an AI agent may read, by keyword, optionally narrowed by the register's three classifications: `category` (what they do: a top category slug such as 'software-engineering', or a subcategory), `industry` (who it's for, e.g. 'legal-technology') and `delivery` ('software', 'services' or 'hardware'), combined with AND. A classification only narrows the results; it never changes which supplier comes first (contactable first, then by name). Returns name, slug, category, location, description, `contactable` (true only for suppliers who have switched agent access on, the
- **Get public pulse** (`search.handshakr_get_public_pulse.get`): Recent public activity in the Handshakr register: suppliers newly published, suppliers claimed, and import runs. Only suppliers an AI agent may read are named. `source_label` says in words where a listing came from, or null; `trust_score` is null: no score is computed.
- **Get most-read categories** (`search.handshakr_get_most_read_categories.get`): The supplier categories whose Handshakr Passports were read most in the last `days` days (default 7), with the window before for comparison. A read is a fetch of a published passport's record by an AI agent, AI assistant, AI crawler, search engine or person, a crawler's visit to the passport page (counted from the site's crawler log the next night), or a person opening the passport page; other crawlers are not counted. Each category gives `reads`, `ai_reads`, `search_reads`, `people_reads`, `prev_reads`, `prev_covered` (whether the previous window lies wholly inside the crawler log, which begi
