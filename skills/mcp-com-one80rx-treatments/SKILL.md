# One80Rx Treatments

Read-only One80Rx treatment facts for AI agents. Not medical advice.

Hosted MCP server `https://agents.one80rx.com/mcp`, listed in the official MCP registry as `com.one80rx/treatments`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List treatments** (`tools.treatments_list_treatments.get`): List public One80Rx treatments using generic names. Each entry says what the medication or protocol is and points at its public source page. No prices, brand names, or promised results. A licensed provider decides whether any treatment is appropriate. Read-only. Collects nothing.
- **How One80Rx works** (`tools.treatments_how_it_works.get`): Describe the public One80Rx process: an online assessment, a decision by an independent licensed provider, and pharmacy fulfillment only if that provider authorizes treatment. Includes the age minimum and that One80Rx operates in all 50 US states. Read-only.
- **Get FAQs** (`tools.treatments_get_faqs.get`): Return frequently asked questions copied from public One80Rx treatment pages and from FAQPage structured data on One80Rx Learn. Every item includes its source URL. Read-only. Not medical advice.
- **List educational resources** (`tools.treatments_list_resources.get`): List educational guides published on learn.one80rx.com. Guides are general information. A guide is not an offer of treatment. Read-only.
- **Get intake link** (`tools.treatments_get_intake_link.get`): Return https://one80rx.com/eligibility. Adds ?protocol= only for semaglutide, tirzepatide, glp-1-microdose, or trt_glp1_oral. Any other value is rejected and is not added to the URL. Read-only.
