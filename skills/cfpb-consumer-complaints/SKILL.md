# CFPB Consumer Complaints

Search the US Consumer Financial Protection Bureau's public database of complaints about banks, lenders, card issuers and credit bureaus, and how each company responded.

- **Category:** finance
- **Website:** https://cfpb.github.io/api/ccdb/
- **API:** https://www.consumerfinance.gov
- **robots.txt:** 14 rules apply
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search consumer complaints by keyword

`finance.cfpb_consumer_compla_complaints.get` · `GET /data-research/consumer-complaints/search/api/v1/` · passed 3/3 live tests, ~4496 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search_term` | yes | string | `"overdraft"` |
| `size` | no | integer |  |
| `sort` | no | string |  |
| `product` | no | string |  |

Example:

```json
{
  "action": "finance.cfpb_consumer_compla_complaints.get",
  "inputs": {
    "search_term": "overdraft"
  }
}
```

### Get one complaint by its ID

`finance.cfpb_consumer_compla_complaints2.get` · `GET /data-research/consumer-complaints/search/api/v1/{complaintId}` · passed 3/3 live tests, ~663 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `complaintId` | yes | string | `"34535495"` |

Example:

```json
{
  "action": "finance.cfpb_consumer_compla_complaints2.get",
  "inputs": {
    "complaintId": "34535495"
  }
}
```

## Site map

Crawled 3 page(s) on https://cfpb.github.io.

