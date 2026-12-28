# Idescat (Statistics Catalonia)

Search Catalan towns and get population and key figures for a municipality.

- **Category:** data
- **Website:** https://www.idescat.cat/dev/api/?lang=en
- **API:** https://api.idescat.cat
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Population of places matching a name

`data.es_idescat_catalonia_catalonia.search` · `GET /pob/v1/cerca.json` · passed 3/3 live tests, ~1403 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"girona"` |
| `lang` | no | string |  |

Example:

```json
{
  "action": "data.es_idescat_catalonia_catalonia.search",
  "inputs": {
    "q": "girona"
  }
}
```

### Key figures for a municipality

`data.es_idescat_catalonia_catalonia.get` · `GET /emex/v1/dades.json` · passed 3/3 live tests, ~1246 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `id` | yes | string | `"080193"` |
| `lang` | no | string |  |

Example:

```json
{
  "action": "data.es_idescat_catalonia_catalonia.get",
  "inputs": {
    "id": "080193"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.idescat.cat.
Forms found: 7 (7 search).
OpenSearch: https://www.idescat.cat/xml/opensearch-ca.xml
Publishes llms.txt.

