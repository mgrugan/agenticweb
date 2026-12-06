# Pay2GPT

Pay2GPT plans and prices, Markdown how-to guides, and the business activation API for ChatGPT.

Hosted MCP server `https://pay2gpt.com/mcp`, listed in the official MCP registry as `com.pay2gpt/pay2gpt`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **List plans and prices** (`developer.pay2gpt_list_plans.get`): List every Pay2GPT plan (ChatGPT Go, Plus, Pro, Codex credits and the rest) with its current price in US cents for each website payment method (card, alipay, crypto), whether it can be bought now, and its checkout URL. Card and Alipay include the card service fee; crypto pays the list price. Ruble methods are quoted at checkout.
- **List guides and articles** (`developer.pay2gpt_list_articles.get`): List Pay2GPT's how-to guides (ordering, paying, connecting a ChatGPT account, renewing) and blog articles in one language, each with its title, page URL and Markdown URL. Pass a URL to read_page for the full text.
