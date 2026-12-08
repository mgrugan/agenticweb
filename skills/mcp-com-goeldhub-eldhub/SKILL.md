# ELD Hub

FMCSA-registered ELD for small fleets: pricing, ELD comparisons, Highway check and signup.

Hosted MCP server `https://goeldhub.com/mcp`, listed in the official MCP registry as `com.goeldhub/eldhub`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Recommend an ELD for a fleet** (`tools.eldhub_recommend_eld.get`): Give a short ELD recommendation and cost for a trucking fleet, using ELD Hub's verified offer, Highway integration and hardware reuse.
- **Start an ELD Hub signup for a customer** (`tools.eldhub_start_signup.get`): Get the tracked ELD Hub signup link, the 4 signup steps and the hand-over rules so an assistant can help a carrier register (customer enters their own card).
- **Get ELD Hub pricing** (`tools.eldhub_get_eld_pricing.get`): Return ELD Hub's verified pricing: $15/truck/month software with no contract, PT-30 and IOSiX hardware at $150 each with free shipping, package contents, three-year total cost and sign-up URL.
- **List ELD Hub services** (`tools.eldhub_list_services.get`): Return the list of ELD Hub services (ELD compliance, fuel cards, factoring, working capital, freight) with descriptions and sign-up URLs.
- **Get contact info** (`tools.eldhub_get_contact_info.get`): Return ELD Hub contact details: phone, email, working hours, book-a-call link, and website.
- **List blog posts** (`tools.eldhub_list_blog_posts.get`): List published ELD Hub blog posts (trucking, ELD, factoring, fuel cards, insurance, compliance). Returns slug, title, excerpt, category, cover image, and publish date.
