# opendata.maryland.gov

Open data published by opendata.maryland.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://opendata.maryland.gov
- **API:** https://opendata.maryland.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Maryland Port Administration General Cargo

`government.opendata_maryland_da_top2.get` · `GET /resource/2ir4-626w.json` · passed 3/3 live tests, ~486 ms

Maryland Port Administration General Cargo Monthly Data for the MPA's public terminals (Souce: Internal MPA data)

Example:

```json
{
  "action": "government.opendata_maryland_da_top2.get",
  "inputs": {}
}
```

### Reported Sewer Overflows

`government.opendata_maryland_da_top3.get` · `GET /resource/3rgd-zjxx.json` · passed 3/3 live tests, ~1887 ms

NOTE: This dataset is no longer updated. Due to a change in databases, overflows after after January 31, 2023 are reported at https://opendata.maryland.gov/dataset/Reported-Sewer-Overflows-New-for-2023-/stgj-u72u/data_preview Reported sewer overflows from January 1, 2005 through January 31, 2023. Although MDE requires that all public sewer system owners or operators report ove…

Example:

```json
{
  "action": "government.opendata_maryland_da_top3.get",
  "inputs": {}
}
```

### Search the datasets published on opendata.maryland.gov

`government.opendata_maryland_da_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~179 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"opendata.maryland.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.opendata_maryland_da_datasets.search",
  "inputs": {
    "domains": "opendata.maryland.gov",
    "limit": 10
  }
}
```

## Site map

Crawled 1 page(s) on https://opendata.maryland.gov.
Forms found: 2 (2 search).
OpenSearch: https://opendata.maryland.gov/opensearch.xml

## Not used

- `/resource/pgna-cxjh.json`: failed live test: response exceeds 1000000 bytes
- `/resource/jwfa-fdxs.json`: failed live test: response exceeds 1000000 bytes
- `/resource/{dataset_id}.json`: failed live test: response exceeds 1000000 bytes

