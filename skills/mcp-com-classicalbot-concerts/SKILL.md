# ClassicalBot

Upcoming classical concerts worldwide: opera, recitals, orchestral, chamber and soundtrack concerts.

Hosted MCP server `https://classicalbot.com/mcp`, listed in the official MCP registry as `com.classicalbot/concerts`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find composers, works, soundtracks, performers, venues and cities** (`tools.concerts_lookup.search`): Resolve names to ClassicalBot IDs before searching concerts. Look up one name per call: for "Mahler in Vienna", look up "Mahler" with kinds ["composer"] and "Vienna" with kinds ["city"]. Matching ignores case and accents; every result shows its number of upcoming concerts, so prefer the well-performed namesake. Works match every word against title, catalogue number and composer: "mahler symphony 2", "bwv 244".
