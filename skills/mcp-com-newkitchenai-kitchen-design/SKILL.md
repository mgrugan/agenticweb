# NewKitchenAI - Kitchen Design Reference

Read-only kitchen styles, materials, AI design examples and pricing from NewKitchenAI.

Hosted MCP server `https://newkitchenai.com/mcp`, listed in the official MCP registry as `com.newkitchenai/kitchen-design`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **NewKitchenAI capabilities and limits** (`tools.kitchen_design_get_product_info.get`): Get photo-based kitchen design capabilities, payment requirements, limitations and official website links. Does not generate images.
- **Kitchen style catalog** (`tools.kitchen_design_list_kitchen_styles.get`): List the kitchen design styles and preview-image links available on NewKitchenAI.
- **Kitchen materials and lighting options** (`tools.kitchen_design_get_kitchen_materials.get`): Look up cabinet finishes, countertops, backsplash, flooring, lighting and kitchen element options in the website tool.
- **Kitchen remodel and refinement examples** (`tools.kitchen_design_get_design_examples.get`): Get existing and unfinished kitchen before/after examples, plus a cabinet-color and countertop refinement sequence.
- **NewKitchenAI pricing** (`tools.kitchen_design_get_pricing.get`): Read official one-time credit-pack prices and usage rules. Reads the website with a dated fallback if unavailable. Does not purchase or charge credits.
