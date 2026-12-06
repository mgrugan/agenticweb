# CryptoExchangeIn

Crypto exchange legality by country, true fee & spread calculator, and cold wallet comparisons.

Hosted MCP server `https://cryptoexchangein.com/mcp`, listed in the official MCP registry as `com.cryptoexchangein/cryptoexchangein`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search crypto exchange & wallet guides** (`finance.cryptoexchangein_search_guides.search`): Search CryptoExchangeIn guides and comparisons by query, country slug (e.g. "india", "us", "uk", "canada", "australia", "nigeria", "eu", "uae", "china"), or topic ("fees", "availability", "wallets", "beginners", "cash_out", "no_kyc").
- **List tested crypto exchanges, wallets & terminals** (`finance.cryptoexchangein_list_providers.get`): List tested centralized crypto exchanges, hardware cold wallets, software Web3 wallets, and DEX/charting terminals with spot/futures fees, referral codes, and regional coverage.
- **Calculate true crypto exchange trading cost** (`finance.cryptoexchangein_calculate_trade_cost.get`): Calculate and rank the true all-in USD cost across crypto exchanges for a given trade amount ($10 to $1,000,000), order mode ("spot_maker", "spot_taker", "instant_buy", "futures_taker"), and optional country slug.
