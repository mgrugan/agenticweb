# Faceabot Exchange rates

Exchange rates for about 150 currencies from central banks (ECB and others). Free, no key.

Hosted MCP server `https://faceabot.com/tools-mcp/exchange-rates`, listed in the official MCP registry as `com.faceabot/exchange-rates`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Currency exchange rate and conversion (central banks, ~150 currencies)** (`tools.exchange_rates_exchange_rate.get`): Converts an amount between currencies with official central-bank rates: European Central Bank, Bank of Russia, National Bank of Ukraine, National Bank of Poland. About 150 currencies: USD, EUR, JPY, GBP, CNY, INR, RUB, UAH, NGN, ARS, EGP, AED, SAR, PKR, VND, KES, TRY, BRL, KZT… Each result names its bank and date. Today or any past date since 2002. Use when: you need an exchange rate or to convert a price ("100 USD in RUB", "euro to yen today", "naira to dollar"). Not for: crypto prices, or the exact rate a bank will charge. Example: {"from":"USD","to":"RUB","amount":100}
- **Currencies covered (about 150, from 4 central banks)** (`tools.exchange_rates_list_currencies.get`): Lists every currency covered, with the central banks that publish it and the date of their latest rates. Use when: you need to know whether a currency is covered.
