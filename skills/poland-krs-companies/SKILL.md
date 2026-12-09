# Poland National Court Register (KRS)

Get the official current extract for a Polish company from the National Court Register: name, address, share capital, management board and business activities.

- **Category:** business
- **Website:** https://prs.ms.gov.pl/krs/openApi
- **API:** https://api-krs.ms.gov.pl
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Current register extract for a Polish company

`business.poland_krs_companies_companies.get` · `GET /api/krs/OdpisAktualny/{krs}` · passed 3/3 live tests, ~402 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `krs` | yes | string | `"0000028860"` |
| `rejestr` | yes | string | `"P"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "business.poland_krs_companies_companies.get",
  "inputs": {
    "krs": "0000028860",
    "rejestr": "P",
    "format": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://prs.ms.gov.pl.

