# Claim Raven Public VA Research

Look up public VA rules, legal authority, presumptions, forms, accredited help and rating estimates.

Hosted MCP server `https://mcp.claimraven.com/research`, listed in the official MCP registry as `com.claimraven/va-research`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check VA presumptive conditions** (`tools.va_research_check_presumptive_conditions.get`): Use when checking VA presumptive programs (PACT Act, Agent Orange, Gulf War, radiation, Camp Lejeune) by condition, service location, program id or any combination. Returns qualifying dates and places, each matching condition's rule_type (presumption, special_review or check_exact_diagnosis), confirm_diagnosis flag, remaining requirements, special rules and statutory/regulatory links. A presumption addresses only the link to service. Public law, no account needed. A daily limit applies.
- **Find the right VA form** (`tools.va_research_find_va_form.search`): Use when finding up to 3 VA forms by form number or plain-language need. Returns official and plain titles, when VA uses each form, alternatives, third-party sections, submission methods, va.gov and Claim Raven links, and decision_review_options for post-decision forms. Does not submit forms to VA. No account needed. A daily limit applies.
