# Mode VC Investor Atlas: 3,650+ VC Firms & 13,000+ Partners

Search 3,650+ institutional venture capital firms and 13,000+ partners by stage, sector, and HQ.

Hosted MCP server `https://modevc.com/api/mcp/investors`, listed in the official MCP registry as `com.modevc/investor-atlas`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the Mode VC Investor Atlas** (`search.investor_atlas_search_investors.search`): Searches the Mode VC Investor Atlas, a directory of venture capital firms and their partners compiled from public information (counts are in the response). Filter by firm or partner name, sector, entry stage, and headquarters or location. Stage and check size are as reported by each firm where available; it does not hold portfolio companies or fund performance.
- **Mode VC Investment Thesis and Criteria** (`search.investor_atlas_get_mode_vc_thesis_and_crite.get`): Returns Mode VC's published investment parameters as stated on https://modevc.com/thesis: ticket size, geography focus, stage, core conviction and how to pitch.
- **Recently Closed Venture Capital Funds (SEC Form D and Primary Sources)** (`search.investor_atlas_get_newly_closed_vc_funds.get`): Lists newly raised and closed venture capital funds verified from SEC EDGAR Form D Venture Capital Fund filings and primary firm announcements, matched against the Mode VC Investor Atlas. Read-only lookup returning fund name, firm slug, fund size USD, announced date, and source URLs.
- **Preview matched VC pitch forms and build a Common App packet** (`search.investor_atlas_match_vc_intake_forms.get`): Read-only Venture Common App previewer: searches verified HTTP-200 public VC pitch forms across the Investor Atlas, returns the top 5 preview matches (total_matches shows full count), and maps a structured founder pitch packet into tailored answers and prefill URLs. Does not submit or store PII. Call submit_and_match_common_app with consent=true after founder review to unlock all matched VC forms and save to Mode VC.
- **Search Verified VC Pass Reasons** (`search.investor_atlas_search_vc_pass_reasons.search`): Search source-verified VC pass reasons, translations, fixes, and revisit days. Uncited rules stay hidden.
- **Simulate VC Response** (`search.investor_atlas_simulate_vc_response.get`): Deterministic application pre-flight simulator. Scores pass rules, checks Atlas stage/sector/geo fit for an optional firm, flags missing fields in needs_manual_check, and drafts a reply.
