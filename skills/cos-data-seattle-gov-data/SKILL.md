# cos-data.seattle.gov

Open data published by cos-data.seattle.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://cos-data.seattle.gov
- **API:** https://cos-data.seattle.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Seattle Real Time Fire 911 Calls

`government.cos_data_seattle_dat_top1.get` · `GET /resource/kzjm-xkqj.json` · passed 3/3 live tests, ~2266 ms

Provides Seattle Fire Department 911 dispatches. Updated every 5 minutes.

Example:

```json
{
  "action": "government.cos_data_seattle_dat_top1.get",
  "inputs": {}
}
```

### Current Fleet Surplus/Auction List

`government.cos_data_seattle_dat_top3.get` · `GET /resource/6gnm-7jex.json` · passed 3/3 live tests, ~729 ms

Most recent list of fleet equipment sent to auction

Example:

```json
{
  "action": "government.cos_data_seattle_dat_top3.get",
  "inputs": {}
}
```

### Sold Fleet Equipment

`government.cos_data_seattle_dat_top4.get` · `GET /resource/y6ef-jf2w.json` · passed 3/3 live tests, ~625 ms

This dataset includes sales data for fleet equipment that was sold in the current and previous three years. This dataset does not include sales data for Seattle City Light (SCL) fleet equipment.

Example:

```json
{
  "action": "government.cos_data_seattle_dat_top4.get",
  "inputs": {}
}
```

### Search the datasets published on cos-data.seattle.gov

`government.cos_data_seattle_dat_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~105 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"cos-data.seattle.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.cos_data_seattle_dat_datasets.search",
  "inputs": {
    "domains": "cos-data.seattle.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on cos-data.seattle.gov

`government.cos_data_seattle_dat_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~3027 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"kzjm-xkqj"` |

Example:

```json
{
  "action": "government.cos_data_seattle_dat_rows.get",
  "inputs": {
    "dataset_id": "kzjm-xkqj"
  }
}
```

## Site map

Crawled 1 page(s) on https://cos-data.seattle.gov.
Forms found: 2 (2 search).

## Not used

- `/resource/egc4-d24i.json`: failed live test: timeout

