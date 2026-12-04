# data.delaware.gov

Open data published by data.delaware.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.delaware.gov
- **API:** https://data.delaware.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Delaware Business Licenses

`government.data_delaware_data_top1.get` · `GET /resource/5zy2-grhr.json` · passed 3/3 live tests, ~1055 ms

Information for businesses currently licensed in Delaware.

Example:

```json
{
  "action": "government.data_delaware_data_top1.get",
  "inputs": {}
}
```

### Permitted Septic Systems

`government.data_delaware_data_top2.get` · `GET /resource/mv7j-tx3u.json` · passed 3/3 live tests, ~476 ms

A listing of permits for the installation of small (individual structure) and large (multi-structure) septic systems. This dataset includes information such as location (tax parcel), size and capacity, date, and permit number.

Example:

```json
{
  "action": "government.data_delaware_data_top2.get",
  "inputs": {}
}
```

### Food Establishment Inspection Violations

`government.data_delaware_data_top4.get` · `GET /resource/384s-wygj.json` · passed 3/3 live tests, ~1395 ms

This is a public use data file on Delaware Food Establishment inspections for the past two years. It includes a list of food establishments with violations reported during inspections. There may be more than one record for a specific food establishment for a specific inspection date. Multiple records for the same food establishment and inspection date indicate multiple violati…

Example:

```json
{
  "action": "government.data_delaware_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.delaware.gov

`government.data_delaware_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~102 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.delaware.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_delaware_data_datasets.search",
  "inputs": {
    "domains": "data.delaware.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.delaware.gov

`government.data_delaware_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~298 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"5zy2-grhr"` |

Example:

```json
{
  "action": "government.data_delaware_data_rows.get",
  "inputs": {
    "dataset_id": "5zy2-grhr"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.delaware.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.delaware.gov/opensearch.xml

## Not used

- `/resource/2655-qn8j.json`: failed live test: response exceeds 1000000 bytes

