# Finland Business Register (PRH/YTJ)

Look up Finnish companies in the official trade register: business ID, names, addresses, legal form, industry and registration status.

- **Category:** business
- **Website:** https://avoindata.prh.fi/en/ytj/swagger-ui
- **API:** https://avoindata.prh.fi
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Look up a Finnish company by business ID

`business.finland_prh_companie_companies.list` · `GET /opendata-ytj-api/v3/companies` · passed 3/3 live tests, ~979 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `businessId` | yes | string | `"0112038-9"` |

Example:

```json
{
  "action": "business.finland_prh_companie_companies.list",
  "inputs": {
    "businessId": "0112038-9"
  }
}
```

### Find Finnish companies by name

`business.finland_prh_companie_companies2.list` · `GET /opendata-ytj-api/v3/companies` · passed 3/3 live tests, ~1925 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"Nokia Oyj"` |
| `location` | no | string |  |

Example:

```json
{
  "action": "business.finland_prh_companie_companies2.list",
  "inputs": {
    "name": "Nokia Oyj"
  }
}
```

## Site map

Crawled 3 page(s) on https://avoindata.prh.fi.

