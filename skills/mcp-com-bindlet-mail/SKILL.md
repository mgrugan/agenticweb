# Bindlet Mail

Prepare and send physical letters, postcards and PDFs with human approval.

Hosted MCP server `https://bindlet.com/mcp`, listed in the official MCP registry as `com.bindlet/mail`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_capabilities** (`tools.mail_get_capabilities.get`): Get dynamic Bindlet product availability, formats, and preview/payment capabilities. Returns current format availability, native template fields, upload limits, revision rules, certification and payment guidance. Call before creating a draft; use get_mailing_options for draft-specific prices. Does not create or change mailings.
- **list_templates** (`tools.mail_list_templates.get`): Discover available native letter or postcard templates and their IDs, field definitions and restrictions in the active provider mode. Use a returned ID and field keys in create_mailing; use get_capabilities for supported formats, uploads and payment workflows. An empty list means no matching template is currently available. Does not create a draft.
- **list_promo_codes** (`tools.mail_list_promo_codes.get`): List currently active Bindlet promo codes that administrators explicitly expose to MCP. Codes remain normal Bindlet promotions and are revalidated server-side when create_checkout applies one.
- **organization_get_capabilities** (`tools.mail_organization_get_capabilitie.get`): Check Organization mailing availability before preparing a mailing. Returns connection status and link, supported letter and postcard formats, recipient and PDF limits, and whether shared or separate PDFs are supported. No arguments or account connection are required to check availability; connect before accessing private contacts or documents. Use get_capabilities for personal mail and organization_get_preparation for an existing preparation. This Organization preview cannot pay, send mail or track orders.
