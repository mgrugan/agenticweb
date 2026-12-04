# com.precision-concretecoating/mcp

Precision Concrete Coating MCP for services, estimates, scheduling, and business information.

Hosted MCP server `https://app.precision-concretecoating.com/api/public/mcp`, listed in the official MCP registry as `com.precision-concretecoating/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Company information** (`tools.mcp_get_company_information.get`): Returns the approved public profile of Precision Concrete Coating: organization identity, owner, services and verified context records. Sourced from the Approved Knowledge database.
- **Current business availability** (`tools.mcp_get_business_status.get`): Returns the current scheduling availability of the business plus the standard project turnaround statements. Reflects the Current Availability control in Approved Knowledge.
- **Service areas** (`tools.mcp_get_service_areas.get`): Returns the approved service areas together with the headquarters, primary city, state, county and overall service region.
- **Frequently asked questions** (`tools.mcp_get_faq.get`): Returns every approved public question-and-answer pair collected from Approved Knowledge, the Warranty Center, Installation Standards and Inspection Standards.
- **Pricing information** (`tools.mcp_get_pricing.get`): Returns approved public pricing statements and the services they apply to. No quoted amounts are generated: Precision Concrete Coating prices every project after an on-site inspection.
- **Warranty information** (`tools.mcp_get_warranty.get`): Returns the approved public warranty knowledge graph: the derived summary plus coverage, exclusions, maintenance requirements, claims process, transfer policy and warranty FAQ records.
