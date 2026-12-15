# WhatTheySay.app

Search startup revenues, founder interviews, book notes and finance creators' moods.

Hosted MCP server `https://whattheysay.app/mcp`, listed in the official MCP registry as `app.whattheysay/whattheysay`. Screened 2026-12-15: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search startups and their revenue** (`finance.whattheysay_search_startups.search`): List of 208 companies named in Starter Story and Nathan Latka interviews over two years: what each does, its type (SaaS, Mobile, Plugin and so on) and the revenue the founder gave in the interview. Optional keyword filter over name, description and type. Revenue is included for the 30 newest companies; older rows come back with revenue_locked. Each row links to our summary of the interview. Revenue is self-reported and unchecked.
- **List books** (`finance.whattheysay_list_books.get`): The books we have written up (personal growth, communication, money): title, author, category, what the book is about and how many takeaways, factual claims and predictions the write-up holds. The write-ups are in Polish. Use the slug with get_book.
- **How finance creators lean on assets** (`finance.whattheysay_asset_moods.get`): For the most discussed assets (stocks, crypto, indices, gold): how many tracked finance YouTubers’ latest statement in the last 60 days reads positive, negative or neutral. Counts of opinions, not a forecast and not advice. Each asset links to the page with every statement, its date and the minute of the video.
