# ThreatNexus

Nation-state APT intel: actor dossiers, ATT&CK coverage, detection rules, intel search, IOC pivots

Hosted MCP server `https://mcp.threatnexus.app/mcp`, listed in the official MCP registry as `app.threatnexus/threatnexus`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search ThreatNexus threat actors** (`search.threatnexus_search_actors.search`): Find nation-state threat actors in the ThreatNexus roster by name or alias, or list them by origin country, motivation, exploited CVE or ATT&CK technique. Returns short profiles with links; use get_actor for a full dossier. Lists are paged: when "next_offset" is a number, call again with that offset to get the rest ("count" is the full total). An alias shared by several actors returns status "ambiguous" with candidates.
- **Search ThreatNexus campaigns** (`search.threatnexus_search_campaigns.search`): Campaigns attributed in ThreatNexus. With an actor: that actor's curated dossier campaigns plus campaign names from recent reporting about it. Without one: campaign names from recent reporting across approved actors, newest first. Filter by keyword or to active campaigns.
- **Search ThreatNexus published reporting** (`search.threatnexus_search_intel.search`): Search threat intelligence reporting that ThreatNexus has collected and analysed (vendor research, CERT advisories, news, CVE alerts), ranked by ThreatNexus' hybrid keyword and semantic search. Returns headlines, links, a summary, CVEs and mentioned actors. The summary is ThreatNexus analysis, or for catalogue sources such as CISA KEV the publisher's own record; summary_source says which. Titles and summaries are third-party derived and marked _untrusted.
- **Which tracked actors a text names** (`search.threatnexus_identify_actors_in_text.get`): Paste a report excerpt, alert or article (up to 4000 characters) and get the ThreatNexus-tracked actors it names, using the same evidence-gated resolver ThreatNexus uses on its own ingest — designators such as "APT34" count on sight, weaker aliases only with naming context. Each match links to its dossier. A name in a text is a mention, not an attribution.
