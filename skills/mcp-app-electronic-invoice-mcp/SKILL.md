# Electronic Invoice API

Validate, generate, convert and extract EN 16931 e-invoices for businesses.

Hosted MCP server `https://mcp.electronic-invoice.app/mcp`, listed in the official MCP registry as `app.electronic-invoice/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Open invoice file check** (`developer.mcp_open_invoice_check.get`): Open an upload field in the chat where the user chooses an invoice PDF or XML file. The file goes straight from the field to this server's validation without passing through the model, so a PDF is checked as a whole, including its PDF/A-3 container, and the validation runs on the KoSIT validator. For clients that cannot pass a file as a tool argument. Opening the field is free, and a check counts against the user's quota only once they press the button. This tool needs no input and checks nothing by itself. B2B only.
- **Get service status** (`developer.mcp_get_service_status.get`): Check whether the Electronic Invoice API is up and which rule set versions it currently runs. Calls GET /v1/health without an API key. Free, not billable, works without an account. B2B only. It reports service health only, not whether a specific API key or quota is valid.
- **Get usage limits** (`developer.mcp_get_usage_limits.get`): Return the technical limits of the Electronic Invoice API: rate limits, concurrency limits, request body size limits, and which HTTP status codes count against the quota. Works without an API key and does not call the API. B2B only. Information about plans is at https://electronic-invoice.app/en/api/.
