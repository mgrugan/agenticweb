# ExteriorIndia: home exterior, interior and renovation costs (India)

Indian home quotes: interiors, renovation, house plans, Vastu, solar for flats, EMI, city rates

Hosted MCP server `https://exteriorindia.com/mcp`, listed in the official MCP registry as `com.exteriorindia/exteriorindia`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **ExteriorIndia services, cities and site tools** (`tools.exteriorindia_list_services.get`): What ExteriorIndia does, the 19 cities it serves (with state and price factor), service pages, enquiry form options and links to its free calculators, elevation designer, colour visualizer and price guide PDF.
- **Exterior material rates per sq ft** (`tools.exteriorindia_get_material_rates.get`): Indicative 2026 installed rates (INR per sq ft, before GST) for exterior materials: acp-cladding, hpl-cladding, stone-cladding, glass-facade, texture-paint, exterior-paint, waterproofing, wpc-louvers. With a city, rates are adjusted by that city factor. Returns what the rate includes, typical life, upkeep and what drives the price.
- **Work items available for quotations** (`tools.exteriorindia_list_work_items.get`): Lists the work item keys build_quotation understands (exterior materials, elevation design packages, construction, architect fees, false ceiling, modular kitchen, wardrobes, bathrooms, interior packages, windows, tiling), each with unit and indicative rate range.
- **Front elevation (house front) cost estimate** (`tools.exteriorindia_estimate_front_elevation.get`): Estimates the cost of a new house front: feature wall in the chosen material, exterior paint on the rest and the 3D elevation design fee, from the number of floors and the plot (front) width. Returns an itemised range and a link that opens the same design in the free online elevation designer.
- **Indian exterior colour combinations with real shade codes** (`tools.exteriorindia_suggest_exterior_colours.get`): Suggests house exterior colour combinations using real Asian Paints exterior shade names, codes and hex values, with climate advice for the city. Can also list shades of one colour family.
- **Search ExteriorIndia guides and pages** (`tools.exteriorindia_search_exteriorindia.search`): Searches ExteriorIndia's cost guides, design ideas, city pages and service pages. Returns titles, links and short excerpts.
