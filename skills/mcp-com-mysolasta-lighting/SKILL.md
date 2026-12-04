# Solasta Lighting estimates

Price ranges, roofline KML help and dealer quote requests for permanent roofline lighting.

Hosted MCP server `https://mcp.mysolasta.com/mcp`, listed in the official MCP registry as `com.mysolasta/lighting`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **How to map a roofline** (`shopping.lighting_kml_instructions.get`): Step-by-step instructions for dropping roofline pins in Google Earth and exporting them as a KML file, named so the dealer can measure them.
- **Upload page for drawings** (`shopping.lighting_drawing_upload_link.get`): A link to a page where the person uploads their architectural drawing set (PDF) and sees the estimate right away. Use it when you can't pass the file to estimate_from_drawing. The page shows an estimate id; ask the person to paste it back, then read it with get_estimate.
