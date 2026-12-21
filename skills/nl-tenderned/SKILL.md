# TenderNed (Netherlands public tenders)

Latest Dutch public procurement notices with buyer, deadline and description.

- **Category:** government
- **Website:** https://www.tenderned.nl/info/nl/over-tenderned/open-data
- **API:** https://www.tenderned.nl
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Get one publication by id

`government.nl_tenderned_procurement.get` · `GET /papi/tenderned-rs-tns/v2/publicaties/{publicatieId}` · passed 3/3 live tests, ~171 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `publicatieId` | yes | string | `"452607"` |

Example:

```json
{
  "action": "government.nl_tenderned_procurement.get",
  "inputs": {
    "publicatieId": "452607"
  }
}
```

### List recent tender publications

`government.nl_tenderned_procurement.list` · `GET /papi/tenderned-rs-tns/v2/publicaties` · passed 3/3 live tests, ~161 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | yes | integer | `0` |
| `size` | yes | integer | `5` |

Example:

```json
{
  "action": "government.nl_tenderned_procurement.list",
  "inputs": {
    "page": 0,
    "size": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://www.tenderned.nl.

