# CMS Open Payments

Find the Open Payments datasets that record payments from drug and medical-device companies to US doctors and teaching hospitals.

- **Category:** health
- **Website:** https://openpaymentsdata.cms.gov/
- **API:** https://openpaymentsdata.cms.gov
- **robots.txt:** 1 rules apply, crawl delay 5s
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search Open Payments datasets by keyword

`health.us_cms_open_payments_open_payments.get` · `GET /api/1/search` · passed 3/3 live tests, ~118 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `fulltext` | yes | string | `"general"` |

Example:

```json
{
  "action": "health.us_cms_open_payments_open_payments.get",
  "inputs": {
    "fulltext": "general"
  }
}
```

### Get one Open Payments dataset's description and download links

`health.us_cms_open_payments_open_payments2.get` · `GET /api/1/metastore/schemas/dataset/items/{datasetId}` · passed 3/3 live tests, ~128 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `datasetId` | yes | string | `"0380bbeb-aea1-58b6-b708-829f92a48202"` |

Example:

```json
{
  "action": "health.us_cms_open_payments_open_payments2.get",
  "inputs": {
    "datasetId": "0380bbeb-aea1-58b6-b708-829f92a48202"
  }
}
```

## Site map

Crawled 1 page(s) on https://openpaymentsdata.cms.gov.

