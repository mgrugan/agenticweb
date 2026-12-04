# Plain Freight

All-in DDP quotes for China to USA shipments, 100 g to 2,000 kg, from a live rate card

Hosted MCP server `https://plainfreight.com/api/mcp`, listed in the official MCP registry as `com.plainfreight/quotes`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Estimate China to USA shipping cost** (`tools.quotes_estimate_price.get`): Rough price estimate for shipping goods from China to a US address, 100 g to 2,000 kg. Records nothing, contacts no one and needs no email. Inputs: total weight, and optionally the product and carton sizes or total volume. Returns estimated door to door prices in USD for air (and sea from 10 kg chargeable weight), the chargeable weight used (the greater of actual weight and carton volume in cm3 / 6,000), transit estimates, and whether US import duty is included. Figures come from Plain Freight's pricing engine for densely packed goods, priced on the applicable rate; goods that need a review ge
