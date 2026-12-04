# data.weho.org

Open data published by data.weho.org: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.weho.org
- **API:** https://data.weho.org
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Active Contracts

`government.data_weho_data_top1.get` · `GET /resource/atdr-sk64.json` · passed 3/3 live tests, ~467 ms

This dataset contains active City contracts as of April 10th, 2024. The following are the contract types: franch = Franchise Agreements, grants = City Grants, graphic&pr = Graphic Artist, lease = Leasing Agreement, m-donate = Memorandum of Understanding, m-mou = Memorandum of Understanding, profsvcs = Professional & Contract Services, pworks = Public Works & Construction, recr…

Example:

```json
{
  "action": "government.data_weho_data_top1.get",
  "inputs": {}
}
```

### Rental Buyout Tracking

`government.data_weho_data_top2.get` · `GET /resource/di8z-6ihr.json` · passed 3/3 live tests, ~272 ms

Example:

```json
{
  "action": "government.data_weho_data_top2.get",
  "inputs": {}
}
```

### West Hollywood Visual Survey of Properties Subject to the Seismic Retrofit Or…

`government.data_weho_data_top3.get` · `GET /resource/52pw-42ra.json` · passed 3/3 live tests, ~429 ms

Welcome to the West Hollywood Seismic Retrofit open data portal. Buildings subject the City's Seismic Retrofit Ordinances can be found on this page. Addresses may be looked up individually or a list of all properties subject to the ordinances is also available with the ability to filter the information in various ways. Being included in the survey only indicates that a buildin…

Example:

```json
{
  "action": "government.data_weho_data_top3.get",
  "inputs": {}
}
```

### Citywide Traffic Volumes

`government.data_weho_data_top4.get` · `GET /resource/g47c-h4yt.json` · passed 3/3 live tests, ~633 ms

One of the City's ongoing strategic programs is to control traffic volumes, decrease traffic speeds and create safer walking and bicycling conditions. In an effort to do this, the City regularly surveys traffic conditions. This dataset contains the City's most recent traffic volume data.

Example:

```json
{
  "action": "government.data_weho_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.weho.org

`government.data_weho_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~106 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.weho.org"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_weho_data_datasets.search",
  "inputs": {
    "domains": "data.weho.org",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.weho.org

`government.data_weho_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~415 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"atdr-sk64"` |

Example:

```json
{
  "action": "government.data_weho_data_rows.get",
  "inputs": {
    "dataset_id": "atdr-sk64"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.weho.org.
Forms found: 3 (3 search).
OpenSearch: https://data.weho.org/opensearch.xml

