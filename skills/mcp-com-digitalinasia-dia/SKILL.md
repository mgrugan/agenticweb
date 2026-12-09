# Digital in Asia

Asia's digital economy: AI, gaming, ecommerce, payments. Articles, trackers, reports, glossary.

Hosted MCP server `https://mcp.digitalinasia.com/mcp`, listed in the official MCP registry as `com.digitalinasia/dia`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search Digital in Asia** (`shopping.dia_search_dia.search`): Semantic search across Digital in Asia articles, trackers, reports and glossary on Asia's digital economy (AI, gaming, ecommerce, payments, super apps, policy). Understands natural-language questions. Returns titles, URLs, dates and the most relevant passages.
- **Get a DIA tracker** (`shopping.dia_get_tracker.get`): Get structured data tables from a Digital in Asia market tracker (payment rails, LLM availability and benchmarks, gaming, ecommerce marketplaces, AI policy, AI market size). Call with no arguments to list trackers.
- **List DIA reports** (`shopping.dia_list_reports.get`): List Digital in Asia's free research reports with titles, descriptions, dates and links.
- **Define an Asia digital economy term** (`shopping.dia_get_glossary_term.get`): Look up a term in the Digital in Asia glossary (103 terms, e.g. UPI, QRIS, super app, live commerce, sovereign AI). Returns the definition and link; suggests close matches.
- **Get DIA figures** (`shopping.dia_get_figures.get`): Look up specific figures stated on Digital in Asia (about 7,700 sourced data points across Asia's digital economy): market sizes, internet and smartphone users, ecommerce GMV, wallet users, market shares, revenue, funding and valuations, AI and gaming market sizes, policy budgets. Each figure comes with its period, the original source (publisher, date, link) and the DIA pages that use it. Most recent periods first.
- **Latest DIA articles** (`shopping.dia_get_latest_articles.get`): The most recent Digital in Asia articles, optionally filtered by a phrase.
