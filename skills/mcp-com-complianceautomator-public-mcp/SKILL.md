# ComplianceAutomator Public MCP

Public read-only compliance guidance, readiness checklists, resources, frameworks, and products.

Hosted MCP server `https://www.complianceautomator.com/api/mcp`, listed in the official MCP registry as `com.complianceautomator/public-mcp`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List compliance products** (`tools.public_mcp_list_products.get`): Use when someone wants current compliance document or toolkit options. Returns the public catalog, framework coverage, starting USD price, and product URL; it does not purchase anything.
- **List supported frameworks** (`tools.public_mcp_list_frameworks.get`): Use to check which framework labels appear in the public ComplianceAutomator catalog and which products map to them. This is catalog coverage, not legal applicability advice.
- **Search public compliance knowledge** (`tools.public_mcp_search_compliance_knowledge.search`): Use first for a plain-language compliance question or topic when no exact resource slug is known. Searches only public ComplianceAutomator products, guides, and published blog posts, returning ranked source links and the follow-up tool for a fuller summary.
- **Get the public methodology** (`tools.public_mcp_get_methodology.get`): Use when someone needs a credible starting approach for scope, ownership, policies, evidence, and human review. Returns educational readiness principles and explicit limits; it is not a compliance determination.
- **Get the public workflow** (`tools.public_mcp_get_how_it_works.get`): Use when someone asks how to start or what the platform actually does. Explains the document-independent readiness workspace, optional document paths, current workspace pricing, capabilities, and boundaries without accessing customer records.
- **Get a preliminary readiness checklist** (`tools.public_mcp_get_readiness_checklist.get`): Use when a team needs practical first steps and typical evidence categories for SOC 2, ISO 27001, HIPAA, or GDPR preparation. Returns a conservative public checklist only—not a complete control library, applicability decision, assessment, audit, or certification.
