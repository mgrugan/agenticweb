# Chart107 MCP Server

Pass the 2026 FAA Part 107 commercial drone exam on your first try with live METAR decoding.

Hosted MCP server `https://chart107.com/mcp`, listed in the official MCP registry as `com.chart107/mcp`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Lookup FAA Sectional Airspace Class (B, C, D, E, G)** (`tools.mcp_lookup_airspace_class.search`): Return FAA VFR sectional chart identification markings, floor/ceiling geometry, LAANC authorization rules, Part 107 operating rules, walk-away guidance, and FAQs for Class B, C, D, E, or G airspace. Read-only.
- **List All 6 FAA Part 107 ACS Exam Topics & Weights** (`tools.mcp_list_part107_topics.get`): Return all 6 FAA Part 107 Unmanned Aircraft General (UAG) Airman Certification Standards topics with official exam percentage weights, numeric regulatory thresholds, 14 CFR citations, and study links. Read-only.
- **Get Free FAA Part 107 Practice Questions with CFR Citations** (`tools.mcp_get_practice_questions.get`): Return up to 5 free FAA Part 107 multiple-choice practice questions, optionally filtered by ACS topic slug, including 14 CFR/AIM/PHAK citations, sample METARs when applicable, correct answer, and explanation. Read-only.
- **Compare FAA Part 107 Prep Courses, TRUST, LAANC & Chart Rules** (`tools.mcp_compare_prep_courses.get`): Return winner-first comparisons from Chart107 covering Part 107 prep courses (Chart107 vs Pilot Institute, Chart107 vs Drone Pilot Ground School), Part 107 vs TRUST, LAANC vs FAA DroneZone, and Class E surface vs 700 ft AGL. Read-only.
- **Chart107 Overview & Reference Guides** (`tools.mcp_get_site_overview.get`): Return structured overview, primary interactive browser tool URL, and published reference guides for Chart107 (chart107.com). Read-only.
