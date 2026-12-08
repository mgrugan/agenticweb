# opendata.camden.gov.uk

Open data published by opendata.camden.gov.uk: search its datasets and read their rows.

- **Category:** government
- **Website:** https://opendata.camden.gov.uk
- **API:** https://opendata.camden.gov.uk
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Camden Fire Risk Assessments

`government.opendata_camden_data_top4.get` · `GET /resource/g7pt-6m5r.json` · passed 3/3 live tests, ~378 ms

On 3 July 2017, the Leader of the Council, Georgia Gould made a public commitment to publish Fire Risk Assessments for all blocks above 10 storeys in the interests of resident safety and transparency. FRAs are inevitably technical documents so we have produced a set of Frequently Asked Questions to help the reader to interpret them. Each individual FRA is prefaced with a summa…

Example:

```json
{
  "action": "government.opendata_camden_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on opendata.camden.gov.uk

`government.opendata_camden_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~120 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"opendata.camden.gov.uk"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.opendata_camden_data_datasets.search",
  "inputs": {
    "domains": "opendata.camden.gov.uk",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://opendata.camden.gov.uk.
Forms found: 2 (2 search).
OpenSearch: https://opendata.camden.gov.uk/opensearch.xml

## Not used

- `/resource/x43g-c2rf.json`: failed live test: response exceeds 1000000 bytes
- `/resource/tr8t-gqz7.json`: failed live test: response exceeds 1000000 bytes
- `/resource/2eiu-s2cw.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

