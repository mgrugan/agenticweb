# data.nola.gov

Open data published by data.nola.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.nola.gov
- **API:** https://data.nola.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Code Enforcement All Violations

`government.data_nola_data_top2.get` · `GET /resource/3ehi-je3s.json` · passed 3/3 live tests, ~2810 ms

Code Enforcement All Violations.

Example:

```json
{
  "action": "government.data_nola_data_top2.get",
  "inputs": {}
}
```

### Calls for Service 2013

`government.data_nola_data_top4.get` · `GET /resource/5fn8-vtui.json` · passed 3/3 live tests, ~1292 ms

This dataset reflects incidents that have been reported to the New Orleans Police Department in 2013. Data is provided by Orleans Parish Communication District (OPCD), the administrative office of 9-1-1 for the City of New Orleans. In the OPCD system, NOPD may reclassify or change the signal type for up to 36 hours after the incident is marked up. For information about an inci…

Example:

```json
{
  "action": "government.data_nola_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.nola.gov

`government.data_nola_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~89 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.nola.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_nola_data_datasets.search",
  "inputs": {
    "domains": "data.nola.gov",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.nola.gov.

## Not used

- `/resource/9mnw-mbde.json`: failed live test: response exceeds 1000000 bytes
- `/resource/rcm3-fn58.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

