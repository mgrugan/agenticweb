# EPK Properties Public Knowledge MCP

Public EPK real estate listings and multilingual guides for Panama and the Dominican Republic.

Hosted MCP server `https://mcp.epkproperties.com/mcp`, listed in the official MCP registry as `com.epkproperties/public-knowledge`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search EPK public knowledge** (`tools.public_knowledge_search.search`): Use this for EPK public knowledge searches and always when one request combines property listings with guides, regulations, taxes, residency, relocation, or due diligence. It returns both result types in one response and remains compatible with company knowledge and deep research.
- **Search public properties** (`tools.public_knowledge_search_properties.search`): Use this when the user wants only public EPK Properties listings with explicit country, sale/rent, property type, price, bedroom, bathroom, area, location, or descriptive-keyword filters. SALE and RENT searches also include SALE_AND_RENT listings because they are available for the requested operation. If the same request also asks for guides or regulations, use search instead so both kinds appear together.
- **Search public real estate guides** (`tools.public_knowledge_search_guides.search`): Use this when the user asks only for EPK public guidance about buying, taxation, regulations, residency, locations, rental management, relocation, or due diligence in Panama or the Dominican Republic. If the same request also asks for properties, use search instead so both kinds appear together.
