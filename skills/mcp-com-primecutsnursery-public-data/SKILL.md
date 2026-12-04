# Prime Cuts Nursery

Live cannabis clone inventory, seasonal pricing, CA delivery quotes, cultivar genetics. Read-only.

Hosted MCP server `https://www.primecutsnursery.com/api/mcp`, listed in the official MCP registry as `com.primecutsnursery/public-data`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Prime Cuts Nursery business profile** (`tools.public_data_get_business.get`): Who Prime Cuts Nursery is: legal name, phone, email, address, hours, state licence, who may buy, ordering minimums and volume tiers, deposit/delivery terms, testing policy summary, social links, and content counts. Use for any question about contacting, visiting, or ordering from the nursery.
- **HLVd / pathogen testing program** (`tools.public_data_get_testing_policy.get`): How mother plants and incoming genetics are tested (RT-qPCR), which pathogens, how often, the incoming HLVd positive rate, and whether results are available to buyers.
- **Nursery location and delivery area** (`tools.public_data_get_locations.get`): Nursery address and visit policy, California delivery terms (eligibility, free-delivery threshold, teen delivery fee) and the regional pages the nursery serves.
- **Search strains, breeders and articles** (`tools.public_data_search.search`): One-call search across cultivars (meaning-aware: names, aliases, lineage, aroma, colour, flowering, yield, breeder), the breeder registry and published articles. Start here when a user names a strain, breeder or topic and you are not sure of the slug; use list_strains for ranked cultivar results with filters.
- **List / filter cultivars** (`tools.public_data_list_strains.get`): Meaning-aware search over the 335-cultivar encyclopedia, ranked by relevance. Free-text 'q' understands phrases like "short flowering", "high yield", "purple strains", "gas", "OG lineage", "Zkittlez terp profile", "Prime Cuts exclusives", or a breeder name; the same meanings are available as explicit filters. Every result carries 'matched_on' (the factual fields it matched) and the response carries 'interpreted' (how q was read). Nothing is inferred beyond the documented record. Each result includes a 'menu' block with a live-availability URL when Prime Cuts sells the cultivar.
