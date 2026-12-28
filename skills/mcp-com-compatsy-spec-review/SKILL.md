# Compatsy CSI Specification Review

Pre-bid construction spec review: risky clauses, addendum changes and reviewed federal bids.

Hosted MCP server `https://compatsy.com/claude/mcp`, listed in the official MCP registry as `com.compatsy/spec-review`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List CSI trade risk playbooks** (`tools.spec_review_list_trade_playbooks.get`): List the 15 deterministic pre-bid commercial and MEP (Divisions 00, 01, 23, 26) specification risk rules checked by Compatsy.
- **Get sample pre-bid CSI risk report** (`tools.spec_review_get_sample_bid_report.get`): Return the example CSI specification risk report (a made-up 486-page clinic & central plant project) with quotes, page citations, RFIs, and bid exclusions ($0 cost). For real documents, use find_public_bids.
- **Find open federal construction bids with their spec risks** (`tools.spec_review_find_public_bids.search`): List open federal (SAM.gov) construction solicitations Compatsy has already reviewed, soonest deadline first, each with its high and medium risk counts, up to 3 flagged clauses with short verbatim quotes, and links to the public report and the SAM.gov notice. Covers only bids Compatsy has reviewed, not every open bid.
- **Review a full project manual PDF** (`tools.spec_review_review_full_manual.get`): How to review a whole CSI project manual (hundreds of pages) for all 15 pre-bid traps: returns the upload link, what is free (a 1-section preview, and a full-manual X-Ray with a work email), the paid options and prices, and how the PDF is handled. Use when the user has a full spec book or PDF, which is too large to paste into chat.
