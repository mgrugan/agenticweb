# Lithophanes

Lithophane size, filament and STL estimates, print settings, 3D print cost and prices.

Hosted MCP server `https://lithophanes.app/mcp`, listed in the official MCP registry as `app.lithophanes/lithophane`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Lithophane size, filament and STL estimate** (`tools.lithophane_lithophane_estimate.get`): Printed size (mm), grams of PLA and STL file size for a lithophane of a given shape, width and wall thickness, from the same mesh engine as the lithophanes.app maker. Also says whether the options need Pro.
- **Recommended lithophane thickness and print settings** (`tools.lithophane_lithophane_settings.get`): Recommended wall thickness, border, size and resolution per lithophane shape, the allowed ranges, and slicer settings (layer height, infill, orientation, filament, light).
- **3D print cost calculator** (`tools.lithophane_print_cost.get`): Cost of a 3D print (any print, not only lithophanes) from filament grams and print time: filament, electricity, printer wear and failed prints, plus a selling price with markup. USD by default; any currency works if all prices use it.
- **Lithophanes plans and prices** (`tools.lithophane_lithophane_pricing.get`): What lithophanes.app offers and its exact prices: free lithophanes in every single-photo shape, Pro (several photos in one print and the light box kit), the Gift pack and the Commercial license (one-time), what each includes, and the refund policy.
- **How to make a lithophane from a photo** (`tools.lithophane_how_to_make_lithophane.get`): Step-by-step: turn a photo into a 3D-printable lithophane STL and print it, with a link to the maker for the chosen shape. MCP can't receive photos; the photo is added on the site.
