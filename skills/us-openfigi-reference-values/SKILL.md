# OpenFIGI Reference Values

Bloomberg's open FIGI service: the allowed values for exchange codes, market identifier codes (MIC), security types, market sectors and currencies used when mapping tickers, CUSIPs and ISINs to FIGIs.

- **Category:** finance
- **Website:** https://www.openfigi.com/api/documentation
- **API:** https://api.openfigi.com
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List allowed values for a FIGI mapping field

`finance.us_openfigi_referenc_reference.get` · `GET /v3/mapping/values/{key}` · passed 3/3 live tests, ~125 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `key` | yes | string | `"micCode"` |

Example:

```json
{
  "action": "finance.us_openfigi_referenc_reference.get",
  "inputs": {
    "key": "micCode"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.openfigi.com.
Forms found: 1 (0 search).

