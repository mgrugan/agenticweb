# data.roseville.ca.us

Open data published by data.roseville.ca.us: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.roseville.ca.us
- **API:** https://data.roseville.ca.us
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Catalog of Enterprise Systems

`government.data_roseville_ca_us_top1.get` · `GET /resource/rvhx-gmk2.json` · passed 3/3 live tests, ~3159 ms

SB272 requires that local agencies create a catalog of enterprise systems used and that information be made publicly available on the agency’s website. This dataset serves as a repository of such data and will be updated annually.

Example:

```json
{
  "action": "government.data_roseville_ca_us_top1.get",
  "inputs": {}
}
```

### Building Permits Issued

`government.data_roseville_ca_us_top2.get` · `GET /resource/buxi-gsvq.json` · passed 3/3 live tests, ~730 ms

Example:

```json
{
  "action": "government.data_roseville_ca_us_top2.get",
  "inputs": {}
}
```

### Stale Dated Checks

`government.data_roseville_ca_us_top3.get` · `GET /resource/vtyn-52t8.json` · passed 3/3 live tests, ~390 ms

Roseville's Stale Dated Checks (UNCL) as of December, 2026.

Example:

```json
{
  "action": "government.data_roseville_ca_us_top3.get",
  "inputs": {}
}
```

### % Signalized Intersections

`government.data_roseville_ca_us_top4.get` · `GET /resource/iseh-jzzb.json` · passed 3/3 live tests, ~676 ms

% Signalized Intersections Meeting City's Efficiency Policy

Example:

```json
{
  "action": "government.data_roseville_ca_us_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.roseville.ca.us

`government.data_roseville_ca_us_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~74 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.roseville.ca.us"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_roseville_ca_us_datasets.search",
  "inputs": {
    "domains": "data.roseville.ca.us",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.roseville.ca.us

`government.data_roseville_ca_us_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~4109 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"rvhx-gmk2"` |

Example:

```json
{
  "action": "government.data_roseville_ca_us_rows.get",
  "inputs": {
    "dataset_id": "rvhx-gmk2"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.roseville.ca.us.
Forms found: 2 (2 search).
OpenSearch: https://data.roseville.ca.us/opensearch.xml

