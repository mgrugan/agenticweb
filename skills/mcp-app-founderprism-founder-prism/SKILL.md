# Founder Prism

Ask great founders anything: exact quotes with timestamped video links from 1,364 clips.

Hosted MCP server `https://founderprism.app/mcp`, listed in the official MCP registry as `app.founderprism/founder-prism`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search transcripts** (`media.founder_prism_search_passages.search`): Find ranked timestamped transcript passages on a subject, or set exact: true to locate a specific quote. Returns verbatim passages, context, speaker labels and watchAt links.
- **Search clips** (`media.founder_prism_search_clips.search`): List clips matching words in their lesson, title, speakers or transcript, or browse with filters alone (omit query). Sort by relevance, views, recent or usefulness.
- **Browse collections** (`media.founder_prism_browse.get`): Open a curated collection: handpicked, popular, recent, short (<=45s), top_rated or quotes (word-aligned verbatim quotes). Combine with topic or founder.
- **List founders** (`media.founder_prism_list_founders.get`): Search people in the archive by name or company, with clip counts, sourced company links and dated USD net-worth estimates.
- **Archive overview** (`media.founder_prism_get_library.get`): Get archive coverage and counts, the 13 topics with clip counts, collections, attribution guidance and bulk JSON data links.
- **Search founder clips (OpenAI research shape)** (`media.founder_prism_search.search`): Search founder clips in the standard search shape used by research clients (returns {results:[{id,title,url}]}).
