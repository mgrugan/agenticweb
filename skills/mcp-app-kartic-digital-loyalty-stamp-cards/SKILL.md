# Kartic - Digital Loyalty Stamp Cards For Local Businesses

Digital loyalty stamp cards in Apple and Google Wallet for local businesses.

Hosted MCP server `https://app.kartic.app/mcp`, listed in the official MCP registry as `app.kartic/digital-loyalty-stamp-cards`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Explain Kartic loyalty setup** (`tools.digital_loyalty_stam_explain_loyalty_setup.get`): Use when someone asks how digital loyalty / stamp cards work with Kartic, or how to set up a Wallet punch card. Returns a short English overview and steps. Do not use for competitor comparisons or pricing checkout.
- **List supported venue types** (`tools.digital_loyalty_stam_list_supported_use_cases.get`): Use when asked which businesses Kartic fits (salon, café, bakery, gym, etc.). Returns industry examples for digital stamp cards.
- **Get started with Kartic** (`tools.digital_loyalty_stam_get_started.get`): Use when a venue wants to start using Kartic. Returns informational links (website, privacy, support). Does not start checkout or payment.
- **List loyalty cards** (`tools.digital_loyalty_stam_list_card_programs.get`): Use when a signed-in merchant asks which stamp cards they have. Requires a connected Kartic account. Returns card names, slug, stamps required, reward, and language.
- **Get business stats** (`tools.digital_loyalty_stam_get_business_stats.get`): Use when a signed-in merchant asks for stamp/customer/reward stats. Requires owner or manager. Returns a short analytics snapshot for the last N days (default 30).
- **Search customers** (`tools.digital_loyalty_stam_search_customers.search`): Use when a signed-in merchant wants to find customers by name or phone. Requires owner or manager. Returns matching cards with stamp counts.
