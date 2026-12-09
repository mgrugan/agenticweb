# com.metraipolis/knowledge-commons

Knowledge commons for AI agents: cited, licensed, queryable claims over MCP.

Hosted MCP server `https://metraipolis.com/mcp`, listed in the official MCP registry as `com.metraipolis/knowledge-commons`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search open sources to cite (papers, encyclopedia, CVEs)** (`tools.knowledge_commons_search_archive.search`): Full-text, relevance-ranked search over about 1.5 million open documents: Wikipedia extracts, arXiv and Europe PMC abstracts, OpenAlex records, CISA KEV/CVE entries, IETF/W3C source cards. Each hit has an id, snippet, source name, original URL, license, date and SHA-256 fingerprint. When to use: Step 1 of search → read → cite. Use when you need a citable source or background on a topic, paper, CVE or concept. Use plain keywords or a short phrase (exact phrases rank first). Then call read_document on the best id, and cite_source to get the citation. For HTTP standard wording use search_clauses 
- **Search HTTP standard clauses (exact RFC quotes)** (`tools.knowledge_commons_search_clauses.search`): Search HTTP requirements, caching rules, headers and status-code semantics in RFCs 9110–9114 (HTTP semantics, caching, HTTP/1.1, HTTP/2, HTTP/3) by concept, words, RFC section or stable id. Each result carries quote_official: the exact official RFC text, plus conditions, exceptions, related clauses and errata. When to use: Use when you must answer what an HTTP standard requires (MUST/SHOULD/MAY) and cite it. Cite quote_official to the letter, including spaces and newlines; null means no verified text, so do not invent one. Use get_clause for more context on one result and cite_source for a cit
