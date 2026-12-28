# 3dp6

3dp6's 3D-printing models, materials, guides and guide prices, free generators, and quote requests.

Hosted MCP server `https://3dp6.com/mcp`, listed in the official MCP registry as `com.3dp6/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search 3D models** (`tools.mcp_search_models.search`): Searches 3dp6's own library of printable models by what a part is or does, in any order of words. Returns each match's name, size, category and page. Without a query it lists a category, or everything. Prices and files are in get_model.
- **List printing materials** (`tools.mcp_list_materials.get`): Lists the filaments 3dp6 prints in, by family, with what each family is good for. With a material it returns that one in full: finish, what to watch for, and its colours with codes and hex values. Colours are the manufacturer's list, not stock.
- **Search 3D-printing guides** (`tools.mcp_search_guides.search`): Searches 3dp6's published 3D-printing guides: choosing materials, tolerances and fit, preparing files, design for printing, repairs and costs. Returns titles, summaries and page links. Without a query it lists the newest. The text of a guide is in get_guide.
- **Search what businesses have made** (`tools.mcp_search_commercial_outcomes.search`): Searches 3dp6's catalogue of things a business might want designed or made in the UK, by purpose, problem, object or limit: showing samples to customers, fixing something without drilling, replacing a part nobody makes, a first batch before a mould. Returns situations with page links, and no prices. Work 3dp6 does not take is said to be so.
- **What a quote request holds** (`tools.mcp_get_quote_request_guide.get`): Describes a request for a quote to 3dp6: the two details it needs, the optional ones, how it is handled, its limits, and what 3dp6 does not make. Sends nothing.
- **Describe the generators** (`tools.mcp_generators_discover.get`): Describes the three free generators (drawer organisers, Gridfinity, pegboard): what each makes, the file formats, the limits and the JSON schema of a design. All sizes are millimetres.
