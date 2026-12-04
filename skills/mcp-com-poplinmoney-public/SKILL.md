# Poplin

Estimate payments: fees, exchange rates, account details and the countries money can be sent to

Hosted MCP server `https://agents.poplinmoney.com/public`, listed in the official MCP registry as `com.poplinmoney/public`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Legal documents** (`tools.public_list_legal_documents.get`): Lists Poplin's published legal documents, such as the terms of service, privacy policy and risk disclosure, with a link to the full text of each. Use it when someone asks about Poplin's terms, policies or what it doesn't allow. It returns links, not summaries.
- **Account details** (`tools.public_get_receiving_accounts.get`): Lists the currencies Poplin gives account details in, whether those details take payments from other people, and the fee and the limits on a payment received, for personal and business accounts. Pass a country to see whether people living there can get each currency's account details. Use it when someone asks how to get paid by bank transfer, in which currencies, or what it costs.
- **Sending to bank accounts** (`tools.public_get_payout_options.get`): Lists where money can be sent to a bank account: the country, the currency it arrives in, the method, the fee, the smallest and largest amounts and how fast it arrives, for personal and business accounts. Give a country, a currency or both. Use it when someone asks whether they can send money to a country, what it costs or how long it takes.
- **Supported countries** (`tools.public_get_supported_countries.get`): Says which countries people can sign up to Poplin from, including any regions that are excluded, and which countries money can be sent to. Pass a country to check one. Use it when someone asks whether Poplin works where they live or where they want to send money.
- **Banks reached** (`tools.public_list_banks.get`): Lists the banks money can be sent to in a country, with the other names people know them by. Use it when someone asks whether a particular bank is supported. Only some countries have a bank list.
- **Business sign-up requirements** (`tools.public_get_business_requirements.get`): Shows what a business in a country is asked for when it signs up: the company types its registry recognizes and what that registry calls the standard documents. Use it when a business owner asks what they need to get started.
