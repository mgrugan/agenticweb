# Statistics Finland Classifications

Official classification code lists from Statistics Finland, including the industry classification (TOL/NACE): list classifications and look up a code.

- **Category:** data
- **Website:** https://data.stat.fi/api/classifications/v2/
- **API:** https://data.stat.fi
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List available classifications

`data.statistics_finland_c_classifications.list` · `GET /api/classifications/v2/classifications` · passed 3/3 live tests, ~432 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "data.statistics_finland_c_classifications.list",
  "inputs": {
    "format": "json"
  }
}
```

### Look up one code in a classification

`data.statistics_finland_c_classifications.get` · `GET /api/classifications/v2/classifications/{classification}/classificationItems/{code}` · passed 3/3 live tests, ~372 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `classification` | yes | string | `"toimiala_1_20080101"` |
| `code` | yes | string | `"69201"` |
| `content` | yes | string | `"data"` |
| `meta` | yes | string | `"max"` |
| `lang` | yes | string | `"en"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "data.statistics_finland_c_classifications.get",
  "inputs": {
    "classification": "toimiala_1_20080101",
    "code": "69201",
    "content": "data",
    "meta": "max",
    "lang": "en",
    "format": "json"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.stat.fi.

