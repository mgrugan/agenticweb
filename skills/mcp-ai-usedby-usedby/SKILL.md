# usedby

Which companies publicly use which AI and software tools, each line with its public source.

Hosted MCP server `https://www.usedby.ai/mcp`, listed in the official MCP registry as `ai.usedby/usedby`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search tools** (`tools.usedby_search_tools.search`): Find AI and software tools tracked on usedby by name, other product name, or what they do (category, topic or task, in English, French, Spanish, German or Portuguese, e.g. 'CRM', 'contract management', 'gestion des contrats'), with how many companies publicly use each.
- **Recent changes** (`tools.usedby_recent_changes.get`): Companies newly listed as customers by tool vendors in the last N days, optionally for one tool. Departures are not published. Each `listed` line carries its `proof` level, strongest first: quote the per-level `mix` next to any total. A line whose source.method is SUBPROCESSOR_LIST is listed as a sub-processor by the company, never a described use. Name only the companies and tools returned in `listed`. Rows carry a short claim: cite claim.url, and the row's source.url (the vendor page that listed the company) when it is not null. listedBy is the day usedby first saw the listing, never an adop
- **AI index of a company panel** (`tools.usedby_get_index.get`): usedby's AI indices of closed company panels (cac-40, law-100, fortune-500, dax-40, ftse-100, sbf-120). No panel: the panels. A panel: headline figures with their definitions, top tools with the per-level mix, and a page of members with each tool's proof level and scope (deployed, pilot, partnership). company: one member with its lines and their sources. Only CONFIRMED or DECLARED lines of scope deployed count as deployed; say pilot or partnership for the others. domainVerified is a domain verified with the vendor, not a deployment and never a customer: keep it apart from every count. Continue
