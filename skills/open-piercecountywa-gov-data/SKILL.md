# open.piercecountywa.gov

Open data published by open.piercecountywa.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://open.piercecountywa.gov
- **API:** https://open.piercecountywa.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Behavioral Health Providers

`government.open_piercecountywa_top1.get` · `GET /resource/use8-bz94.json` · passed 3/3 live tests, ~637 ms

A list of Behavioral Health Providers in Pierce County Washington

Example:

```json
{
  "action": "government.open_piercecountywa_top1.get",
  "inputs": {}
}
```

### Pierce County Behavioral Health Providers

`government.open_piercecountywa_top2.get` · `GET /resource/wmgb-ztwb.json` · passed 3/3 live tests, ~1702 ms

A look at Behavioral Health Providers in Pierce County Washington

Example:

```json
{
  "action": "government.open_piercecountywa_top2.get",
  "inputs": {}
}
```

### Revenue Budget

`government.open_piercecountywa_top3.get` · `GET /resource/nt7a-4b2s.json` · passed 3/3 live tests, ~1723 ms

Example:

```json
{
  "action": "government.open_piercecountywa_top3.get",
  "inputs": {}
}
```

### Properties receiving tax deferrals

`government.open_piercecountywa_top4.get` · `GET /resource/2n6t-ykns.json` · passed 3/3 live tests, ~1153 ms

Map of properties participating in the tax deferral program in Pierce County. This program is available to citizens who are at least age 61 by December 31, 2021 or retired from regular gainful employment by reason of a disability, with an income of $45,708 or less. Exemptions must be renewed once every six years unless there is a change in status or income. Proof of income is…

Example:

```json
{
  "action": "government.open_piercecountywa_top4.get",
  "inputs": {}
}
```

### Get rows from any dataset on open.piercecountywa.gov

`government.open_piercecountywa_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~1299 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"use8-bz94"` |

Example:

```json
{
  "action": "government.open_piercecountywa_rows.get",
  "inputs": {
    "dataset_id": "use8-bz94"
  }
}
```

## Site map

Crawled 1 page(s) on https://open.piercecountywa.gov.
Forms found: 2 (2 search).
OpenSearch: https://open.piercecountywa.gov/opensearch.xml

## Not used

- `/api/catalog/v1`: failed live test: timeout

