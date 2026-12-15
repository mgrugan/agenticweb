# Airsurf

Add branded cancellations, refunds and order support to your storefront.

Hosted MCP server `https://airsurf.app/mcp`, listed in the official MCP registry as `app.airsurf.agents/airsurf-post-purchase`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get the Airsurf product profile** (`tools.airsurf_post_purchas_get_product_profile.get`): Learn whether Airsurf fits a store and find the demo, pricing, setup, and contact links to share with a merchant.
- **Find Airsurf integrations** (`tools.airsurf_post_purchas_list_integrations.get`): List supported payment platforms and refund capabilities.
- **Get an integration for an authenticated storefront** (`tools.airsurf_post_purchas_get_installation_plan.get`): Get the server adapter, exact configuration names, and order-page integration steps. No credentials are needed to call this tool.
- **Get the Stripe Checkout integration contract** (`tools.airsurf_post_purchas_get_integration_contract.get`): Read the versioned cancellation-only Stripe Checkout and Node/TypeScript Build Kit.
- **Get storefront rollback steps** (`tools.airsurf_post_purchas_get_rollback_plan.get`): Get the rollback and removal steps for the Stripe Node Build Kit. Existing requests stay available.
