# Skatteverket Municipal Tax Rates

Swedish Tax Agency table of municipal, regional and church tax rates by municipality and parish, by year.

- **Category:** government
- **Website:** https://www.skatteverket.se/omoss/apierochoppnadata.html
- **API:** https://skatteverket.entryscape.net
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Swedish local tax rates for a municipality

`government.skatteverket_tax_rat_tax.get` · `GET /rowstore/dataset/c67b320b-ffee-4876-b073-dd9236cd2a99` · passed 3/3 live tests, ~463 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `kommun` | yes | string | `"STOCKHOLM"` |
| `_limit` | no | integer |  |
| `_offset` | no | integer |  |

Example:

```json
{
  "action": "government.skatteverket_tax_rat_tax.get",
  "inputs": {
    "kommun": "STOCKHOLM"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.skatteverket.se.

