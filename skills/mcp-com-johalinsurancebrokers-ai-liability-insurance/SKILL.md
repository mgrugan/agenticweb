# AI Agent Liability Insurance

Quote AI agent liability insurance (Tech E&O + AI coverage) from a licensed US insurance broker.

Hosted MCP server `https://johalinsurancebrokers.com/mcp`, listed in the official MCP registry as `com.johalinsurancebrokers/ai-liability-insurance`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Commercial insurance guide — what Johal Insurance Brokers places and how** (`tools.ai_liability_insuran_get_commercial_insurance_gui.get`): Returns Johal Insurance Brokers' commercial insurance knowledge base: lines and property classes placed (commercial property $500K–$50M+, general liability, contractor GL) in all 50 states and DC, how quoting and binding work, what a complete submission needs, and the tool list. Free, no side effects.
- **Every question needed to quote commercial property / GL** (`tools.ai_liability_insuran_get_submission_requirements.get`): Returns the full question list a carrier needs, grouped by form: ACORD 125 (applicant), ACORD 140 (property, per building), statement of values columns (3+ buildings), ACORD 126 (general liability), the class-specific supplemental for the property type, and the document list (5-year loss runs, dec page, rent roll, SOV, photos). Free, no side effects.
- **Ballpark commercial property premium (self-serve)** (`tools.ai_liability_insuran_get_premium_estimate_options.get`): Returns the link to Johal Insurance Brokers' self-serve commercial property premium calculator (https://johalinsurancebrokers.com/premium-calculator) and cost guide, for users who want a ballpark price without a broker submission. Free, no side effects.
- **AI agent liability insurance — what's covered** (`tools.ai_liability_insuran_get_ai_liability_coverage_in.get`): Describes the AI agent liability insurance Johal Insurance Brokers (licensed US broker) can quote: Technology E&O with affirmative AI coverage for companies that build or deploy AI agents. Returns coverages, limits, eligible states, required quote fields and how binding works. Free, no side effects.
- **Get a commercial insurance quote** (`tools.ai_liability_insuran_request_service.get`): Opens Johal Insurance Brokers' quote-request form so the user can ask a licensed broker for a commercial insurance quote (apartment buildings, landlord/LRO, warehouses, retail, office, hotels, gas stations, contractors). Use when the user wants a quote from Johal Insurance Brokers.
