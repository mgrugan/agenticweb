# BigLaw Bear Public Recruiting Data

Research law firms, summer associate openings, application requirements and law school outcomes.

Hosted MCP server `https://www.biglawbear.com/api/mcp`, listed in the official MCP registry as `com.biglawbear/public-recruiting`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search BigLaw Bear Public Data** (`data.public_recruiting_search.search`): Search BigLaw Bear's public directory of law firms, live 1L/2L/3L and diversity fellowship openings, core recruiting data hubs, free recruiting guides, city after-tax pay pages, and ABA law school outcomes. Returns up to 10 ranked, citable results with id, title, and canonical biglawbear.com URL.
- **Search BigLaw Firms** (`data.public_recruiting_search_firms.search`): Search and filter BigLaw firms in BigLaw Bear's public directory by firm name, office city, practice area, Vault rank ceiling, or Am Law rank ceiling. Returns canonical biglawbear.com/firms/<slug> links, sourced pay, rankings, and offices.
- **Search Summer Associate and 1L/2L/3L Openings** (`data.public_recruiting_search_openings.search`): Search BigLaw Bear's live public Job Board (/docket) for 1L summer, 2L summer, 3L entry-level, and 1L diversity fellowship openings, with opening dates, deadlines, office cities, and check dates.
- **Get Firm Application Requirements** (`data.public_recruiting_get_application_requirements.get`): Check whether BigLaw firms require, make optional, or do not accept a cover letter, writing sample, law school transcript, undergraduate transcript, or references, with canonical biglawbear.com links and check dates.
