# Cannon Studio

Public Cannon Studio MCP for product, pricing, workflow, model, and API answers.

Hosted MCP server `https://www.cannonstudio.app/mcp`, listed in the official MCP registry as `app.cannonstudio/cannon-studio`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Cannon Studio Knowledge** (`shopping.cannon_studio_search.search`): Search public Cannon Studio knowledge when a user asks about products, workflows, pricing, models, comparisons, use cases, or developer API docs. Public read-only: no auth, no state changes, no charges; call fetch with a returned id when full source-backed text is needed.
- **List Cannon Studio Capabilities** (`shopping.cannon_studio_list_capabilities.get`): List public Cannon Studio capabilities for an audience, workflow, or output type. Public read-only: no auth, no state changes, no charges; use search or fetch when the user needs deeper source text.
- **Get Cannon Studio Pricing Context** (`shopping.cannon_studio_get_pricing_context.get`): Explain public Cannon Studio pricing, credits, plans, and usage tradeoffs. Public read-only: no auth, no state changes, no charges; use list_offerings or get_checkout_link only when the user asks for available purchase paths.
- **List Cannon Studio Offerings** (`shopping.cannon_studio_list_offerings.get`): List public Cannon Studio plans, credit packs, and team offerings. Public read-only: no auth, no state changes, no charges; returns first-party checkout or inquiry URLs without creating Stripe sessions or granting credits.
- **Get Cannon Studio Model Availability** (`shopping.cannon_studio_get_model_availability.get`): List public Cannon Studio model availability by product surface. Public read-only: no auth, no state changes, no charges; model availability is surface-specific and does not guarantee account eligibility or remaining credits.
- **List Cannon Studio Toolkits** (`shopping.cannon_studio_list_toolkits.get`): List first-party Cannon Studio image, video, audio, subtitle, editing, Composer, and 3D toolkit surfaces, including which ones are developer-API operations and which should be opened in the app or routed through Director Mode. Public read-only: no auth, no state changes, no charges.
