# data.datacenterresearch.org

Open data published by data.datacenterresearch.org: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.datacenterresearch.org
- **API:** https://data.datacenterresearch.org
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Historical Population By Race Over 300 Years

`government.data_datacenterresea_top1.get` · `GET /resource/34pm-mf8u.json` · passed 3/3 live tests, ~134 ms

Count and percent of historical population by race over 300 years in New Orleans

Example:

```json
{
  "action": "government.data_datacenterresea_top1.get",
  "inputs": {}
}
```

### Monthly population indicators from July 2005 through 2020 by ZIP and parish f…

`government.data_datacenterresea_top2.get` · `GET /resource/dw4d-pzfa.json` · passed 3/3 live tests, ~3820 ms

Residential addresses actively receiving mail by ZIP code and parish for the New Orleans metro area and other selected parishes. Monthly data for July 2005 and August 2006-Present month for Orleans, Jefferson, Plaquemines, St. Bernard, St. Charles, St. John the Baptist, and St. Tammany. Monthly data for January 2016-Present month for Ascensions, East Baton Rouge, and Livingsto…

Example:

```json
{
  "action": "government.data_datacenterresea_top2.get",
  "inputs": {}
}
```

### Household Income

`government.data_datacenterresea_top3.get` · `GET /resource/cdhi-nwem.json` · passed 3/3 live tests, ~3385 ms

Median household income by race/ethnicity in New Orleans, Metro New Orleans, and the United States, 1979, 1989, 1999, 2010, 2016

Example:

```json
{
  "action": "government.data_datacenterresea_top3.get",
  "inputs": {}
}
```

### Income Quintiles

`government.data_datacenterresea_top4.get` · `GET /resource/y67b-vwdd.json` · passed 3/3 live tests, ~301 ms

Proportion of households by national income quintiles by race/ethnicity in New Orleans, 1979, 1989, 1999, 2010, 2016

Example:

```json
{
  "action": "government.data_datacenterresea_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.datacenterresearch.org

`government.data_datacenterresea_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~71 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.datacenterresearch.org"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_datacenterresea_datasets.search",
  "inputs": {
    "domains": "data.datacenterresearch.org",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.datacenterresearch.org

`government.data_datacenterresea_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~2458 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"34pm-mf8u"` |

Example:

```json
{
  "action": "government.data_datacenterresea_rows.get",
  "inputs": {
    "dataset_id": "34pm-mf8u"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.datacenterresearch.org.
Forms found: 2 (2 search).
OpenSearch: https://data.datacenterresearch.org/opensearch.xml

