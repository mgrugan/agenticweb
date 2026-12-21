# Statistics Poland Local Data Bank

Find Polish official statistics variables and territorial units (regions, counties, municipalities) by name, and browse the subject tree.

- **Category:** government
- **Website:** https://api.stat.gov.pl/Home/BdlApi?lang=en
- **API:** https://bdl.stat.gov.pl
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List the top-level statistical subjects

`government.statistics_poland_bd_statistics.list` · `GET /api/v1/subjects` · passed 3/3 live tests, ~801 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lang` | yes | string | `"en"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.statistics_poland_bd_statistics.list",
  "inputs": {
    "lang": "en",
    "format": "json"
  }
}
```

### Find territorial units and their codes by name

`government.statistics_poland_bd_statistics.get` · `GET /api/v1/units/search` · passed 3/3 live tests, ~208 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `name` | yes | string | `"Warszawa"` |
| `lang` | yes | string | `"en"` |
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.statistics_poland_bd_statistics.get",
  "inputs": {
    "name": "Warszawa",
    "lang": "en",
    "format": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://api.stat.gov.pl.

## Not used

- `/api/v1/variables/search`: failed live test: HTTP 429

