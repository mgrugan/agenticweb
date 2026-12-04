# Digitaltableteur

Design system contracts, docs search, and usage validation for @digitaltableteur components.

Hosted MCP server `https://www.digitaltableteur.com/mcp`, listed in the official MCP registry as `com.digitaltableteur/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **list_case_studies** (`search.mcp_list_case_studies.get`): List Digitaltableteur portfolio case studies with slug, title, category, tags and URLs.
- **list_pricing_packages** (`search.mcp_list_pricing_packages.get`): List every consulting offer on the pricing page: name, price as shown, duration, pricing model (fixed_scope, hourly, monthly or quoted) and URL.
- **get_hourly_rate** (`search.mcp_get_hourly_rate.get`): Get the hourly rates in EUR as the pricing page shows them: the standard rate and the partnership rate with its conditions. VAT excluded.
- **list_services** (`search.mcp_list_services.get`): List core consulting services (design system audit, component library, tokens, AI DesignOps).
- **list_expertise_stacks** (`search.mcp_list_expertise_stacks.get`): List technology and practice areas (React, Next.js, Storybook, Figma, TypeScript, etc.).
- **list_audiences** (`search.mcp_list_audiences.get`): List client audiences Digitaltableteur serves (startups, scaleups, enterprise, etc.).
