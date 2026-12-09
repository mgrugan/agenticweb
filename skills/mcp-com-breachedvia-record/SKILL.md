# breachedvia, the vendor breach record

Breach notices filed with US attorneys general, by the vendor named as where the breach happened

Hosted MCP server `https://breachedvia.com/api/mcp`, listed in the official MCP registry as `com.breachedvia/record`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find a vendor** (`tools.record_search_vendors.search`): Find a vendor in the breach notices filed with US state attorneys general that name it as where the breach happened. Match by name, domain or a product the notices name ("Change Healthcare", "blackbaud.com", "MOVEit"). Returns up to 10 vendors, each with how many notices and organisations name it, in which states, the median days from breach to notice, and its page to cite. No match means no notice this record holds names that vendor; it does not mean the vendor had no breach.
- **Find an organisation's notices** (`tools.record_search_notices.search`): Find the breach notices an organisation filed that name a vendor as where the breach happened (a hospital, a school district, a retailer). Match by the organisation's name. Returns up to 20 notices: who filed, the state, the date filed, the vendor named and the notice's page. No match means this record holds no such notice from it; it may have filed notices that name no vendor, or in a state this record does not read.
