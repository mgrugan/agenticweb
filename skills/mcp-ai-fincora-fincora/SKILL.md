# Fincora

Free finance and accounting exam practice: exams, syllabus areas, sample questions, facts.

Hosted MCP server `https://fincora.ai/mcp`, listed in the official MCP registry as `ai.fincora/fincora`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List Fincora exams** (`finance.fincora_list_exams.get`): List the exams Fincora covers, with question counts and links. Optionally only one qualification (acca, cima, cfa, cpa, cma, icaew, icap, cia, frm, cfp, uae).
- **Search Fincora** (`finance.fincora_search.search`): Find Fincora exams, syllabus areas and guides by words, such as 'IFRS 16', 'CFA ethics' or 'CPA format'. Returns the best matches with links.
- **Key facts about Fincora** (`finance.fincora_get_facts.get`): Key facts about Fincora: what it is, how many exams and questions, who runs it, cost, contact and independence from exam bodies.
- **List Fincora pages** (`finance.fincora_list_pages.get`): The main Fincora pages with links: about pages (home, FAQ, contact, tools, partners), one page per qualification, and guides. Optionally one kind.
