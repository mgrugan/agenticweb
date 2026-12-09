# Peptides Academy

Evidence-first peptide research: dossier summaries, comparisons and paper search, linked to courses.

Hosted MCP server `https://peptidesacademy.co/mcp`, listed in the official MCP registry as `co.peptidesacademy/peptides-academy`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List peptides** (`search.peptides_academy_list_peptides.get`): List the peptides Peptides Academy covers, or find the ones matching a name, brand name, code name or topic (for example "Ozempic", "BPC-157", "sleep", "GLP-1"). Returns each peptide id, its names, a one-line summary and its course link.
- **Search research papers** (`search.peptides_academy_search_papers.search`): Search the research papers and trial registrations behind the Peptides Academy dossiers by topic, peptide, author or journal, for questions like "what studies looked at BPC-157 and tendon healing" or "semaglutide cardiovascular outcomes". Each hit gives the citation, DOI, PubMed or ClinicalTrials.gov link, the courses whose research uses it, and what our dossier says about it with short verbatim quotes, numbered as sources. It returns citations, links and short quotes, never the papers themselves.
