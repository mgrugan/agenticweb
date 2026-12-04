# Promise Land Appraisal public information

Read public business, appraisal service, and service-area information from Promise Land Appraisal.

Hosted MCP server `https://promiselandappraisals.com/mcp`, listed in the official MCP registry as `com.promiselandappraisals/appraisal-information`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get business profile** (`tools.appraisal_informatio_get_business_profile.get`): Read the business identity, public contact details, and Greater Houston service area.
- **Search appraisal services** (`tools.appraisal_informatio_search_appraisal_services.search`): Find residential appraisal services by matching a short, general question to published service names and descriptions. Do not include a property address, phone number, or email address.
- **Get blank message template** (`tools.appraisal_informatio_get_blank_message_template.get`): Return a blank SMS or email template with placeholders for the details Alex needs. This tool accepts no personal or property details and does not send, submit, or store a message.
