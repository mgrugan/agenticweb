# Banoffee

Brand deals for creators: how many brands fit you, what they sell, rates and pitch tips.

Hosted MCP server `https://banoffee.app/mcp`, listed in the official MCP registry as `app.banoffee/banoffee`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Brand deal statistics for Europe** (`tools.banoffee_get_brand_deal_statistics.get`): How the paid and gifted brand deals on creators' public posts in Europe split over the last 60 days: by creator size (followers), paid versus gifted, and what the brands sell, for Europe and for a country. Also how widely deals spread across brands, and how often brands come back to a creator. All figures are percentages.
- **When brands book creators** (`tools.banoffee_get_brand_deal_calendar.get`): When in the year brands book creators in Europe: a weekly index of how many brand deals creators did against the weeks around (100 is usual, 150 is half as many again), and what times like January, Easter, summer, Black Friday and Christmas do to brand deals.
- **What creators say about brand deals** (`tools.banoffee_get_creator_survey.get`): What creators told Banoffee when they started looking for brand deals: how brand deals find them, the toughest part of landing one, and roughly what their last deal paid. For all creators, for those under 10k followers and for those with 10k or more, where the answers part ways. All figures are percentages of the creators who answered each question.
- **List guides to landing brand deals** (`tools.banoffee_list_creator_guides.get`): Banoffee's free guides for creators on how to get brand deals and sponsorships: finding brands that pay creators like you, deals with a small following, pitching brands, what to charge, turning gifted collabs into paid ones, UGC, agencies, PR packages, and more as they're published. Returns each guide's title, what it covers and its slug for read_creator_guide.
