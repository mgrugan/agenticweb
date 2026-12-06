# Singapore Registered Entities (UEN)

Find businesses and organisations registered in Singapore and their Unique Entity Number (UEN), status and address, from the government's open data portal.

- **Category:** business
- **Website:** https://data.gov.sg/datasets/d_3f960c10fed6145404ca7b821f263b87/view
- **API:** https://data.gov.sg
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Find Singapore-registered entities by name or UEN

`business.singapore_acra_entit_companies.search` · `GET /api/action/datastore_search` · passed 3/3 live tests, ~3346 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `resource_id` | yes | string | `"d_3f960c10fed6145404ca7b821f263b87"` |
| `q` | yes | string | `"DBS BANK"` |
| `limit` | no | integer | `3` |

Example:

```json
{
  "action": "business.singapore_acra_entit_companies.search",
  "inputs": {
    "resource_id": "d_3f960c10fed6145404ca7b821f263b87",
    "q": "DBS BANK",
    "limit": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://data.gov.sg.
Publishes llms.txt.

