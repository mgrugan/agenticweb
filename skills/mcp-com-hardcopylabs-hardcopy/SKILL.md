# HardCopy Labs

Order real 3D prints from chat: send an STL or OpenSCAD model, see one price, get it by UPS.

Hosted MCP server `https://mcp.hardcopylabs.com/mcp`, listed in the official MCP registry as `com.hardcopylabs/hardcopy`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Preview the exact parts before ordering** (`shopping.hardcopy_preview_print_order.get`): Show the buyer exactly what would be printed, with the total price, before they order. Renders each part and prices the whole order. Use it when the user wants to order or reorder a print, or change one they've previewed. Returns, for each part, an image with its dimensions, material, color and quantity, plus one total with shipping included. It does not create an order or a charge. Where the in-chat card isn't supported, show each image_url or give the buyer viewer_url. Parts are drawn separately, not as an assembly. The images come from the real model file. submit_print_job and reorder_print
- **Check a 3D model and get a price** (`shopping.hardcopy_validate_stl.get`): Check whether a 3D model can be printed, and what it would cost. Use this when the user has an STL file (base64-encoded) and wants to know if it is printable or how much it costs. Returns whether the mesh is closed, its dimensions, which printers it fits on, and the total for PLA and PETG with shipping included. It does not create an order. Pass quantity for several copies. For an order with several parts, pass them all in parts: the total includes shipping and handling once, so separate quotes don't add up to the order price. Each checked file returns a model_id that can stand in for the file
