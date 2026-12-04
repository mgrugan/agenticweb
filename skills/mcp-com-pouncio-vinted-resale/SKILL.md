# Pouncio: Vinted resale prices

Resale prices, flips and red flags for second-hand items, from real Vinted sales.

Hosted MCP server `https://pouncio.com/mcp`, listed in the official MCP registry as `com.pouncio/vinted-resale`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Find models worth flipping** (`tools.vinted_resale_find_flips.search`): Use this when someone asks what to buy on Vinted to resell at a profit, what's worth flipping, or the best items to resell within a budget (e.g. 'what can I flip on Vinted with 200 euros?', 'which iPhones are worth reselling?'). Ranks models by the gap between what cheaper listings ask and what they sell for, after buyer protection and shipping, weighted by how many sold. Covers the electronics Pouncio reads most (phones, consoles, laptops). Do not use for the price of one named item (use check_resale_price) or for judging a listing link (use check_listing_deal).
- **Check a listing for red flags** (`tools.vinted_resale_check_listing_text.get`): Use this when someone quotes or pastes a Vinted seller's or buyer's message, or a Vinted listing's description, and asks if it's safe, legit, a scam, or what the red flags are (e.g. 'A Vinted seller wrote: "pay me on WhatsApp and I'll ship today". Is this a scam?', 'this listing says "iCloud locked, sold as is", should I buy?'). Returns each warning sign in the quoted words, found by the same text checks Pouncio's buying bots run before paying: paying or talking outside Vinted, refusing Vinted's item verification, an iCloud or Google lock, a named fault, or only the box for sale. Works in Engl
