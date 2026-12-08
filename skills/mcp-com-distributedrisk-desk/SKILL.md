# Distributed Risk desk

Read the Distributed Risk desk notes and the official US record they cite.

Hosted MCP server `https://www.distributedrisk.com/mcp`, listed in the official MCP registry as `com.distributedrisk/desk`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List desk notes** (`tools.desk_list_notes.get`): Published desk notes, newest first: entry number, date (the day of the official action), published (the day the desk published the note), title, status, topic (cyber or sanctions), readers, source class, a one-line summary, and the note's URL. Pages with limit and offset; total is the count that matches, next_offset the offset of the next page. Filter by topic or reader as on the desk page.
- **Search desk notes** (`tools.desk_search_notes.search`): Find published notes that mention every word of the query (a name, a list, a country, a program, a date) in the title, summary, sources or body.
- **Search the US screening lists** (`tools.desk_search_screening_lists.search`): Search the Consolidated Screening List (OFAC SDN and other Treasury lists; BIS Entity, Denied Persons, Unverified and Military End User lists; State ITAR-debarred and nonproliferation lists) by name, alias or identifier (IMO, SWIFT/BIC, registration number). Close spellings match. Each result gives the list, programs, addresses, IDs, remarks and the official list link; the answer says when each list last changed.
- **OFAC recent actions** (`tools.desk_list_ofac_actions.get`): OFAC's recent actions, newest first: designations and removals, general licenses, FAQs, regulations and settlements, each with its date, categories and the official page. Filter by date or words in the title.
- **Search CISA's KEV catalog** (`tools.desk_search_kev.search`): CISA's Known Exploited Vulnerabilities catalog, newest first: CVE, vendor, product, date added, federal due date, known ransomware use, the required action, FIRST's EPSS estimate, and whether it sits in the AI and agent software stack. Look up one CVE, search vendor or product words, list what was added since a date, or only the AI stack. For one CVE in full, use get_cve.
- **Search the Federal Register** (`tools.desk_search_federal_register.search`): Search Federal Register rules, proposed rules, notices and presidential documents: title, type, agencies, publication and effective dates, citation, abstract and the official document link. Narrow by agency (for example foreign-assets-control-office, industry-and-security-bureau, state-department), type or date.
