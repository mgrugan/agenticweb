# 0miss: AI receptionist for missed calls

AI receptionist that answers missed calls for local businesses: facts, pricing, loss estimate.

Hosted MCP server `https://0miss.ai/mcp`, listed in the official MCP registry as `ai.0miss/receptionist`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **What 0miss is and how it works** (`tools.receptionist_get_0miss_overview.get`): 0miss is an AI voice receptionist for local appointment businesses in Spain (salons, clinics, dentists, physios, vets, gyms, garages, spas). It answers the calls a business misses on its existing number, books appointments into a real calendar and sends the owner a WhatsApp summary. Returns what it does, how it works, features, compliance, the sectors it is built for, FAQ and the sign-up link. Use when someone asks how to stop losing clients to missed calls, or for an AI receptionist / virtual receptionist / call answering service for a small business.
- **0miss plans and prices** (`tools.receptionist_get_0miss_pricing.get`): Returns the current 0miss plans: monthly price in EUR (VAT included), included call minutes, what each plan adds, the free trial and what happens when the minutes run out.
- **0miss for a specific sector** (`tools.receptionist_get_0miss_for_business_type.get`): Returns how 0miss works for one type of business: the typical missed-call problems of that sector, how the assistant handles them, an example call, sector FAQ and the sector page URL.
