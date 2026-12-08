# AusTender Contract Notices

Australian federal government contracts in the Open Contracting standard: look up a contract notice number to get the buyer, supplier, value, dates and description.

- **Category:** government
- **Website:** https://github.com/austender/austender-ocds-api
- **API:** https://api.tenders.gov.au
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get one Australian government contract by its contract notice number

`government.austender_contracts_procurement.get` · `GET /ocds/findById/{contractId}` · passed 3/3 live tests, ~701 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `contractId` | yes | string | `"CN4100000"` |

Example:

```json
{
  "action": "government.austender_contracts_procurement.get",
  "inputs": {
    "contractId": "CN4100000"
  }
}
```

## Site map

Crawled 3 page(s) on https://github.com.
Forms found: 3 (0 search).
OpenSearch: https://github.com/opensearch.xml
Publishes llms.txt.

