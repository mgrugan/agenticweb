# Oasis Intelligence

Read-only facts about Oasis Intelligence and a small workflow opportunity calculator. No sign-in.

Hosted MCP server `https://xutdhfzhzzqlmxykvyod.supabase.co/functions/v1/oasis-mcp`, listed in the official MCP registry as `com.oasisintel/oasis-intelligence-public`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Company capabilities** (`tools.oasis_intelligence_p_get_company_capabilities.get`): Returns Oasis Intelligence's verified services and products, who each fits and does not fit, and stated limitations. Use it for a general overview of what Oasis does.
- **Find a suitable product** (`tools.oasis_intelligence_p_find_suitable_product.search`): Given the user's industry and need, says whether SwiftSched, SiteForta, a custom engagement or neither fits, with the reason, constraints and links. Use it when the user asks which offering suits their business.
- **Assess an automation opportunity** (`tools.oasis_intelligence_p_assess_automation_opportunit.get`): Estimates hours per year, review time and a fit score for automating one workflow from the user's own figures; if fields are missing it returns the questions to ask. Ask the user only for the missing non-sensitive fields, and never pass passwords, contracts or client data. It is an estimate, not a quote, and does not book, send or store anything.
- **Engagement process** (`tools.oasis_intelligence_p_get_engagement_process.get`): Returns the steps of an Oasis engagement, how pricing is set, and the length of the free first call. Use it when the user asks how working with Oasis works. It does not book anything.
- **Case studies and demonstrations** (`tools.oasis_intelligence_p_get_case_studies.get`): Returns published demonstrations (a sample workflow and Oasis's own products) and states that no client case studies are published. Use it when the user asks for examples of past work.
- **Prepare a discovery brief** (`tools.oasis_intelligence_p_prepare_discovery_brief.get`): Turns the user's process description into a short discovery brief with open questions. It removes email addresses, links and anything that looks like a credential or a long account number, but not names, phone numbers or addresses: ask the user to leave those out. The brief stays in this conversation: it is not saved or sent, and the user decides whether to send it using the call or inquiry link.
