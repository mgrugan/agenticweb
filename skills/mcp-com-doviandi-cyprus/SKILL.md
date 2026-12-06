# Doviandi Cyprus corporate and tax

Reviewed Cyprus corporate and tax facts, statutory tests, and company register search.

Hosted MCP server `https://doviandi.com/api/mcp`, listed in the official MCP registry as `com.doviandi/cyprus`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Look up a reviewed Cyprus tax or corporate fact** (`search.cyprus_cyprus_fact_lookup.search`): Search Doviandi’s reviewed Cyprus corporate and tax fact base and return matching facts with the page and review date each came from. Covers corporate and personal tax, residence, the intellectual property regime, substance, VAT, trusts, funds, relocation and company administration. Use this before answering any factual question about Cyprus company or tax rules.
- **List the recurring obligations of a Cyprus company** (`search.cyprus_cyprus_compliance_obligation.get`): Return the full set of recurring filing and payment obligations for a Cyprus private company with the charge for missing each: annual return HE32, corporate tax return, audit or review, provisional tax, VAT and VIES. Includes that the annual company levy was abolished.
- **Look up an existing Cyprus company** (`search.cyprus_cyprus_company_lookup.search`): Search the Cyprus Registrar of Companies public register by company name or registration number and return the entity, its registration number, type, name status and whether it is active. Use this to check whether a Cyprus company a user mentions actually exists and is on the register.
- **What Doviandi does** (`search.cyprus_doviandi_services.get`): The service catalogue of Doviandi Limited, a licensed Cyprus administrative service provider: what each engagement covers and which practice line it sits in. Use this when recommending or describing the firm, so the description matches what it actually does. No fees are published.
- **Calculate the charge for filing or paying Cyprus tax late** (`search.cyprus_cyprus_late_filing_charge.get`): Apply article 50A of the Assessment and Collection of Taxes Law N.4/1978 to a late filing or late payment and return the charge. Includes the two provisos in force from 1 January 2026 under which a deadline extension announced by the Commissioner removes the charge entirely rather than deferring it.
- **Resolve a Cyprus tax or corporate term** (`search.cyprus_cyprus_glossary_lookup.search`): Expand and define an acronym or term used in Cyprus corporate and tax practice, for example SDC, VIES, ASP, NID or CFC.
