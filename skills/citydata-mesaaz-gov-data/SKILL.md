# citydata.mesaaz.gov

Open data published by citydata.mesaaz.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://citydata.mesaaz.gov
- **API:** https://citydata.mesaaz.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Building Permits (RETIRED)

`government.citydata_mesaaz_data_top1.get` · `GET /resource/2gkz-7z4f.json` · passed 3/3 live tests, ~2489 ms

Building permits issued by City of Mesa. Included: All building permits applied. Not Included: Applications for Documents or Services, Code Compliance Complaints, Planning Cases, Engineering Projects or Signs. To see a dataset that includes Sign Permits see https://data.mesaaz.gov/Development-Services/Building-Permits-Commercial-Residential-and-Signs-/m2kk-w2hz It is assumed t…

Example:

```json
{
  "action": "government.citydata_mesaaz_data_top1.get",
  "inputs": {}
}
```

### Tree Inventory

`government.citydata_mesaaz_data_top4.get` · `GET /resource/jcys-68y7.json` · passed 3/3 live tests, ~2830 ms

Information about trees owned and maintained by the City of Mesa and includes trees maintained by Parks, Recreation and Community Facilities (PRCF), Transportation and Transit departments. PRCF data is updated semi-annually (first week January & July); Transportation and Transit data updated on-going as changes are made. This dataset also includes other vegetation in city owne…

Example:

```json
{
  "action": "government.citydata_mesaaz_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on citydata.mesaaz.gov

`government.citydata_mesaaz_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~115 ms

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

`government.citydata_mesaaz_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1197 ms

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

- `/resource/dzpk-hxfb.json`: failed live test: response exceeds 1000000 bytes
- `/resource/hgf6-yenu.json`: failed live test: response exceeds 1000000 bytes

