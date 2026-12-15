# Bindlet Mail

Prepare and send physical letters, postcards and PDFs with human approval.

Hosted MCP server `https://bindlet.com/mcp`, listed in the official MCP registry as `com.bindlet/mail`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **get_capabilities** (`tools.mail_get_capabilities.get`): Get dynamic Bindlet product availability, formats, and preview/payment capabilities. Tool input schemas are authoritative for calling syntax.
- **list_templates** (`tools.mail_list_templates.get`): List the native templates currently available in the active provider mode.
- **list_promo_codes** (`tools.mail_list_promo_codes.get`): List currently active Bindlet promo codes that administrators explicitly expose to MCP. Codes remain normal Bindlet promotions and are revalidated server-side when create_checkout applies one.
- **organization_get_capabilities** (`tools.mail_organization_get_capabilitie.get`): Discover the gated Bindlet Organization preparation preview, supported formats and secure account connection requirements. This preview cannot pay for or send mail.
