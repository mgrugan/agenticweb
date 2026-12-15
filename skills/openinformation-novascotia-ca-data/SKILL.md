# openinformation.novascotia.ca

Open data published by openinformation.novascotia.ca: search its datasets and read their rows.

- **Category:** government
- **Website:** https://openinformation.novascotia.ca
- **API:** https://openinformation.novascotia.ca
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Public Packages Inventory

`government.openinformation_nova_top1.get` · `GET /resource/rms3-4yx6.json` · passed 3/3 live tests, ~1013 ms

Example:

```json
{
  "action": "government.openinformation_nova_top1.get",
  "inputs": {}
}
```

### Search the datasets published on openinformation.novascotia.ca

`government.openinformation_nova_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~113 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"openinformation.novascotia.ca"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.openinformation_nova_datasets.search",
  "inputs": {
    "domains": "openinformation.novascotia.ca",
    "limit": 10
  }
}
```

### Get rows from any dataset on openinformation.novascotia.ca

`government.openinformation_nova_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~434 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"rms3-4yx6"` |

Example:

```json
{
  "action": "government.openinformation_nova_rows.get",
  "inputs": {
    "dataset_id": "rms3-4yx6"
  }
}
```

## Site map

Crawled 1 page(s) on https://openinformation.novascotia.ca.
Forms found: 2 (2 search).
OpenSearch: https://openinformation.novascotia.ca/opensearch.xml

