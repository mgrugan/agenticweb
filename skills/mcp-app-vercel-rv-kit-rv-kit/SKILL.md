# BeachFinder RV Companion Library

Find 13 free campervan/RV worksheets, plan trip records, and view companion-book information.

Hosted MCP server `https://rv-kit.vercel.app/mcp`, listed in the official MCP registry as `app.vercel.rv-kit/rv-kit`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Read RV library downloads, printing help and companion-book information** (`travel.rv_kit_get_rv_library_info.get`): Return the complete public library directory: all 13 free worksheet summaries, the 30-page blank PDF pack, eight-page fictional examples, ZIP and printing help, plus optional companion-book title, author and three purchase options: PDF + EPUB on Gumroad, Kindle on Amazon, and paperback on Amazon, with separate formats, listed USD prices, verified purchase URLs and Amazon.fr alternatives. Free worksheets require no book purchase. This tool supplies metadata and links; it does not fetch downloads, buy anything or return paid book text.
- **Find a campervan or RV worksheet** (`travel.rv_kit_search_rv_worksheets.search`): Search a bounded catalog of 13 free blank U.S. campervan/RV worksheets by a short topic. Returns matching form summaries and verified PDF links; it does not search the web or provide general RV advice. Use topic words, not personal details.
- **Select worksheets for a first campervan or RV trip** (`travel.rv_kit_plan_first_rv_trip.get`): Select and order existing public worksheets for a first trip, overnight stop and follow-up. Options add the equipment-specific storage inventory or technician report. It does not plan a route, calculate equipment capacity, diagnose faults, or approve safety. No names, addresses, VINs or contact details are required.
