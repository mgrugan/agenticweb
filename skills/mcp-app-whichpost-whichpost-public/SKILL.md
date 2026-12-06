# WhichPost (public)

What WhichPost is, how it works, pricing and a simulated sample report. No sign-in.

Hosted MCP server `https://whichpost.app/mcp/public`, listed in the official MCP registry as `app.whichpost/whichpost-public`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **About WhichPost** (`tools.whichpost_public_about_whichpost.get`): What WhichPost does, who it is for and who it isn't for, what a team gets from a report, and where to start. Public information; needs no sign-in.
- **How WhichPost works** (`tools.whichpost_public_how_it_works.get`): How WhichPost works in plain language: the three setup steps, the revenue sources it reads (Stripe, RevenueCat, Superwall, or a Shopify orders export), the post platforms it reads (TikTok, Instagram, YouTube Shorts, X), how each creator gets a decision, and what a product needs for clear results. Public information; needs no sign-in.
- **WhichPost pricing** (`tools.whichpost_public_get_pricing.get`): WhichPost's plans and prices in US dollars (Creator Audit, Monitoring, Studio, Agency), what each is for, and current offers. Public information; needs no sign-in.
- **WhichPost questions and answers** (`tools.whichpost_public_get_faq.get`): Answers to common questions: Stripe key safety, what is read, setup, how a post is credited without a link, accuracy and ranges, what a product needs, promo codes, and what happens when the data isn't enough. Optionally one topic. Public information; needs no sign-in.
- **Privacy and security** (`tools.whichpost_public_privacy_and_security.get`): How WhichPost handles data: read-only keys, what is read and kept, no device or viewer tracking, where data is processed, and what a connected assistant can and can never see. Public information; needs no sign-in.
- **Is WhichPost a fit?** (`tools.whichpost_public_check_fit.get`): A quick, fixed questionnaire: from the revenue source, creators per month, new sign-ups or installs a day and a few yes/no answers, it says whether WhichPost is a good fit now, which plan suits, and the next step. The same answers always give the same result; answers are not stored. Needs no sign-in.
