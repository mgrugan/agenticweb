# data.cityofgainesville.org

Open data published by data.cityofgainesville.org: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.cityofgainesville.org
- **API:** https://data.cityofgainesville.org
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Crime Responses

`government.data_cityofgainesvil_top1.get` · `GET /resource/gvua-xt9q.json` · passed 3/3 live tests, ~1010 ms

Disclaimer: Crime Responses is provided by the Gainesville Police Department (GPD) to document initial details surrounding an incident to which GPD officers respond. This dataset contains crime incidents from 2011 to present and includes a reduced set of fields focused on capturing the type of incident as well when and where an incident occurred. The Incident location addresse…

Example:

```json
{
  "action": "government.data_cityofgainesvil_top1.get",
  "inputs": {}
}
```

### Active and Inactive Businesses

`government.data_cityofgainesvil_top2.get` · `GET /resource/hk2b-em59.json` · passed 3/3 live tests, ~347 ms

Businesses licensed to operate in the City of Gainesville.

Example:

```json
{
  "action": "government.data_cityofgainesvil_top2.get",
  "inputs": {}
}
```

### Building Permits

`government.data_cityofgainesvil_top3.get` · `GET /resource/p798-x3nx.json` · passed 3/3 live tests, ~1155 ms

Building permits issued and closed for all permit types.

Example:

```json
{
  "action": "government.data_cityofgainesvil_top3.get",
  "inputs": {}
}
```

### Search the datasets published on data.cityofgainesville.org

`government.data_cityofgainesvil_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~756 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.cityofgainesville.org"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_cityofgainesvil_datasets.search",
  "inputs": {
    "domains": "data.cityofgainesville.org",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.cityofgainesville.org

`government.data_cityofgainesvil_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~511 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"gvua-xt9q"` |

Example:

```json
{
  "action": "government.data_cityofgainesvil_rows.get",
  "inputs": {
    "dataset_id": "gvua-xt9q"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.cityofgainesville.org.
Forms found: 2 (2 search).
OpenSearch: https://data.cityofgainesville.org/opensearch.xml

## Not used

- `/resource/iecn-3sxx.json`: failed live test: unstable response shape

