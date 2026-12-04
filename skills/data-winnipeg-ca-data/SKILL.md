# data.winnipeg.ca

Open data published by data.winnipeg.ca: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.winnipeg.ca
- **API:** https://data.winnipeg.ca
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Recycling, Garbage and Yard Waste Collection Days

`government.data_winnipeg_ca_dat_top2.get` · `GET /resource/6rcy-9uik.json` · passed 3/3 live tests, ~1294 ms

Collection Day based on Street Address. Follow this link to find the collection date for your specific address: https://myutility.winnipeg.ca/UtilityPortal/RecyclingGarbageYardWaste/findyourcollectionday

Example:

```json
{
  "action": "government.data_winnipeg_ca_dat_top2.get",
  "inputs": {}
}
```

### WFPS Call Logs

`government.data_winnipeg_ca_dat_top3.get` · `GET /resource/yg42-q284.json` · passed 3/3 live tests, ~1121 ms

The data set will list every call the WFPS has responded to between 2015 to present, which units responded, whether it was a medical emergency or fire/rescue call, when the incident resolved, whether it involved a vehicular collision, and which neighbourhood and electoral ward it took place in. The data is based on the calls received, which may not necessitate a unit being sen…

Example:

```json
{
  "action": "government.data_winnipeg_ca_dat_top3.get",
  "inputs": {}
}
```

### Search the datasets published on data.winnipeg.ca

`government.data_winnipeg_ca_dat_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~1386 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.winnipeg.ca"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_winnipeg_ca_dat_datasets.search",
  "inputs": {
    "domains": "data.winnipeg.ca",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.winnipeg.ca.
Forms found: 2 (2 search).
OpenSearch: https://data.winnipeg.ca/opensearch.xml

## Not used

- `/resource/d4mq-wa44.json`: failed live test: response exceeds 1000000 bytes
- `/resource/it4w-cpf4.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

