# Pulis Insurance Services

Independent insurance agency in West Monroe, NY: facts, towns served, and a call-back request.

Hosted MCP server `https://www.pulisinsurance.com/mcp`, listed in the official MCP registry as `com.pulisinsurance/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About Pulis Insurance** (`tools.mcp_get_agency_info.get`): Pulis Insurance Services is an independent insurance agency in West Monroe, NY. We are not tied to one insurance company: a licensed agent, Loucretia Pulis, compares quotes from several insurance companies for auto, home, condo, renters, recreational, umbrella and small business insurance. AI agents can read these facts and send a call-back request, a quote sheet, an appointment request or a policy-service request for the person they act for. A licensed agent quotes and places coverage only after talking with the person. Nothing is bought, bound, changed or cancelled through an AI agent. No pr
- **Insurance we offer** (`tools.mcp_list_insurance_lines.get`): Lists the kinds of insurance Pulis Insurance helps with, each with a short description and its page.
- **Insurance companies we work with** (`tools.mcp_list_carriers.get`): Lists the insurance companies named on the Pulis Insurance site, with each company's legal name and home city, and its own claims and payment links. lines_written and notes are ask the agency unless that company's own page states them.
- **Questions we hear** (`tools.mcp_search_faq.search`): Searches the agency's FAQ. Leave q empty to get every question.
- **How to get a quote** (`tools.mcp_how_to_get_a_quote.get`): You can fill out the quote sheet (preview_quote_sheet, then submit_quote_sheet) with the answers you have, and ask your user for any that are missing. A name, a phone number, an email and consent_to_contact: true are required so Pulis Insurance Services can follow up. Driver's license numbers, dates of birth, VINs and loan details are optional. Pulis Insurance Services will contact the person to finalize. People can also send a call-back request, fill in the quote sheet on the website, use the online quote form, call 315-668-2211 or text 315-847-3933. No prices or quote amounts are returned th
