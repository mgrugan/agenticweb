# EU vacancies tracker

Open vacancies and competitions of the EU institutions, read daily from their official job pages.

Hosted MCP server `https://eujobs.montoyer.com/mcp`, listed in the official MCP registry as `com.montoyer.eujobs/eu-vacancies`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Open EU vacancies** (`tools.eu_vacancies_list_vacancies.get`): The vacancies and open calls of the EU institutions, agencies and bodies that are open for applications or announced, soonest deadline first, 50 at a time. Closed offers are never listed. Competitions for permanent officials are in list_competitions. When you present an offer, link to "url", its page on the site, and to "official_url", the official notice.
- **EU competitions announced, open or under way** (`tools.eu_vacancies_list_competitions.get`): The competitions for officials of the EU institutions, one line per competition whatever the number of its fields: those announced, those open for applications, and those whose selection is under way. Completed competitions are never listed. When you present an offer, link to "url", its page on the site, and to "official_url", the official notice.
