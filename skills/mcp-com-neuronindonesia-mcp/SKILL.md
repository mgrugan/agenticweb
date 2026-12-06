# Neuron Indonesia

Indonesian exam prep: tryout and live class prices, university admissions data, study plans.

Hosted MCP server `https://neuronindonesia.com/mcp`, listed in the official MCP registry as `com.neuronindonesia/mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List tryout packages** (`data.mcp_list_tryout_packages.get`): List Neuron's paid tryout packages with price in IDR, number of full tryouts, access days and features. Use it to answer 'which tryout package should I buy' or 'how much is a CPNS tryout'; filter by exam category or a budget. For one package's full detail use get_tryout_package instead.
- **List live classes** (`data.mcp_list_live_classes.get`): List live Zoom class programs (SNBT, CPNS, BUMN, kedinasan, OJK, English, work abroad) with monthly, quarterly and yearly prices and the free-trial length. Use it for questions about tutoring, live lessons or free trials, not for tryouts.
- **Search Neuron articles and guides** (`data.mcp_search_neuron.search`): Full-text search over neuronindonesia.com articles and guides: UTBK/SNBT schedules and registration, materi TPS, tips, scholarships, majors, CPNS guides. Returns titles, URLs and snippets; read a result in full with read_neuron_page. Not for prices (use the list tools).
