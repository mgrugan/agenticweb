# data.mesaaz.gov

Open data published by data.mesaaz.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.mesaaz.gov
- **API:** https://data.mesaaz.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Park and Recreation Areas

`government.data_mesaaz_data_top2.get` · `GET /resource/w8jb-xjtq.json` · passed 3/3 live tests, ~1235 ms

Example:

```json
{
  "action": "government.data_mesaaz_data_top2.get",
  "inputs": {}
}
```

### Addresses

`government.data_mesaaz_data_top3.get` · `GET /resource/daqn-6zp5.json` · passed 3/3 live tests, ~260 ms

This feature class contains the location of existing addresses within the City of Mesa. Site addresses are active and usable by property owners, the US Post Office, utility companies, etc. The dataset includes unit or suite addresses. Also included in the dataset is the individual pieces of the address (number, number fraction if available, street name and unit/suite number),…

Example:

```json
{
  "action": "government.data_mesaaz_data_top3.get",
  "inputs": {}
}
```

### BikePaths

`government.data_mesaaz_data_top4.get` · `GET /resource/hhbt-mddz.json` · passed 3/3 live tests, ~2176 ms

This dataset contains the city-wide network of on-street bike lanes.

Example:

```json
{
  "action": "government.data_mesaaz_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.mesaaz.gov

`government.data_mesaaz_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~99 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.mesaaz.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_mesaaz_data_datasets.search",
  "inputs": {
    "domains": "data.mesaaz.gov",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://data.mesaaz.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.mesaaz.gov/opensearch.xml

## Not used

- `/resource/4zia-e23b.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

