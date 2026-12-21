# EpassCard API: wallet pass API docs

Docs for the EpassCard wallet pass API: build Apple Wallet and Google Wallet passes from your code

Hosted MCP server `https://mcp.epasscard.com/developers`, listed in the official MCP registry as `com.epasscard/wallet-pass-api`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Search the EpassCard API docs** (`developer.wallet_pass_api_docs_search.search`): Search all EpassCard API v3 docs by words: endpoints, code examples, webhook events, errors, rate limits and the guide. Each hit names where to read it in full.
- **List the EpassCard API v3 endpoints** (`developer.wallet_pass_api_docs_list_endpoints.get`): List every EpassCard API v3 endpoint with its id, method, path and one line. Groups: Cards, Passes, Stamps and points, Account and plan, Webhooks.
- **How to sign EpassCard API calls** (`developer.wallet_pass_api_docs_get_auth.get`): How EpassCard API v3 calls are signed: the x-api-key header, where a developer makes a key, keeping it secret, the key permissions each endpoint needs, and OAuth for apps that act for a signed-in person.
- **EpassCard API errors** (`developer.wallet_pass_api_docs_get_errors.get`): The EpassCard API v3 error shape and every error code with its HTTP status, what happened and the fix. Pass a code for just that one.
- **EpassCard API rate limits** (`developer.wallet_pass_api_docs_get_rate_limits.get`): How many EpassCard API calls are allowed per minute, what is counted per account, key and internet address, and what to do on a 429.
- **EpassCard webhook events** (`developer.wallet_pass_api_docs_list_webhook_events.get`): Every event an EpassCard webhook can send, with what it means. Start a webhook with POST /webhooks.
