# citydata.mesaaz.gov

Open data published by citydata.mesaaz.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://citydata.mesaaz.gov
- **API:** https://citydata.mesaaz.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the datasets published on citydata.mesaaz.gov

`government.citydata_mesaaz_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~117 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"citydata.mesaaz.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.citydata_mesaaz_data_datasets.search",
  "inputs": {
    "domains": "citydata.mesaaz.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on citydata.mesaaz.gov

`government.citydata_mesaaz_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~524 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"2gkz-7z4f"` |

Example:

```json
{
  "action": "government.citydata_mesaaz_data_rows.get",
  "inputs": {
    "dataset_id": "2gkz-7z4f"
  }
}
```

## Site map

Crawled 1 page(s) on https://citydata.mesaaz.gov.
Forms found: 2 (2 search).

## Not used

- `/resource/2gkz-7z4f.json`: failed live test: timeout
- `/resource/dzpk-hxfb.json`: failed live test: response exceeds 1000000 bytes
- `/resource/hgf6-yenu.json`: failed live test: response exceeds 1000000 bytes
- `/resource/jcys-68y7.json`: failed live test: unstable response shape

