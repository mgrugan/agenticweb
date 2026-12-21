# The Humanitarian Data Exchange (HDX)

Open data published by The Humanitarian Data Exchange (HDX): search its datasets, see their details and download links, and read rows from its data tables.

- **Category:** government
- **Website:** https://data.humdata.org
- **API:** https://data.humdata.org/api/3/action
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the datasets published on The Humanitarian Data Exchange (HDX)

`government.data_humdata_data_datasets.search` · `GET /package_search` · passed 3/3 live tests, ~184 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `rows` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_humdata_data_datasets.search",
  "inputs": {
    "rows": 10
  }
}
```

### Get a dataset's details and download links on The Humanitarian Data Exchange …

`government.data_humdata_data_dataset.get` · `GET /package_show` · passed 3/3 live tests, ~98 ms

Get a dataset's details and download links on The Humanitarian Data Exchange (HDX)

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"geo-glide-events"` |

Example:

```json
{
  "action": "government.data_humdata_data_dataset.get",
  "inputs": {
    "id": "geo-glide-events"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.humdata.org.

## Not used

- `/datastore_search`: failed live test: HTTP 403

