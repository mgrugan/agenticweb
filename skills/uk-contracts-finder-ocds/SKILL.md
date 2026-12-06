# UK Contracts Finder

Search UK public-sector tender and contract award notices in the Open Contracting format.

- **Category:** government
- **Website:** https://www.contractsfinder.service.gov.uk/apidocumentation
- **API:** https://www.contractsfinder.service.gov.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search contract notices

`government.uk_contracts_finder_procurement.get` · `GET /Published/Notices/OCDS/Search` · passed 3/3 live tests, ~746 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `limit` | yes | integer | `5` |
| `stages` | no | string |  |
| `publishedFrom` | no | string |  |
| `publishedTo` | no | string |  |

Example:

```json
{
  "action": "government.uk_contracts_finder_procurement.get",
  "inputs": {
    "limit": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://www.contractsfinder.service.gov.uk.

