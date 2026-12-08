# Zengin Japanese Bank Codes

Reference list of Japanese banks and their branches with the Zengin codes needed for domestic bank transfers in Japan.

- **Category:** finance
- **Website:** https://github.com/zengin-code/zengin-code
- **API:** https://zengin-code.github.io
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### All Japanese banks with their 4-digit codes

`finance.zengin_japan_bank_co_bank_codes.get` · `GET /api/banks.json` · passed 3/3 live tests, ~27 ms

Example:

```json
{
  "action": "finance.zengin_japan_bank_co_bank_codes.get",
  "inputs": {}
}
```

### All branches of one Japanese bank with their 3-digit codes

`finance.zengin_japan_bank_co_bank_codes2.get` · `GET /api/branches/{bankCode}.json` · passed 3/3 live tests, ~17 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `bankCode` | yes | string | `"0001"` |

Example:

```json
{
  "action": "finance.zengin_japan_bank_co_bank_codes2.get",
  "inputs": {
    "bankCode": "0001"
  }
}
```

## Site map

Crawled 1 page(s) on https://github.com.
Publishes llms.txt.

