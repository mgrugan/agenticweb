# HandyAPI BIN Lookup

Identify the card scheme, type, issuing bank and country from the first 6-8 digits of a payment card number.

- **Category:** finance
- **Website:** https://www.handyapi.com/bin-list
- **API:** https://data.handyapi.com
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up a card BIN

`finance.handyapi_bin_lookup_bin.get` · `GET /bin/{bin}` · passed 3/3 live tests, ~213 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `bin` | yes | string | `"535316"` |

Example:

```json
{
  "action": "finance.handyapi_bin_lookup_bin.get",
  "inputs": {
    "bin": "535316"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.handyapi.com.

