# Statistics Denmark

Official Danish statistics from Statbank Denmark: consumer prices, daily krone exchange rates and every other published table.

- **Category:** finance
- **Website:** https://www.dst.dk/en/Statistik/hjaelp-til-statistikbanken/api
- **API:** https://api.statbank.dk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### List of subject areas

`finance.statistics_denmark_metadata.list` · `GET /v1/subjects` · passed 3/3 live tests, ~147 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lang` | no | string |  |
| `format` | yes | string | `"JSON"` |

Example:

```json
{
  "action": "finance.statistics_denmark_metadata.list",
  "inputs": {
    "format": "JSON"
  }
}
```

### What a table contains and which values can be chosen

`finance.statistics_denmark_metadata.get` · `GET /v1/tableinfo/{table}` · passed 3/3 live tests, ~307 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `table` | yes | string | `"PRIS111"` |
| `format` | yes | string | `"JSON"` |
| `lang` | no | string |  |

Example:

```json
{
  "action": "finance.statistics_denmark_metadata.get",
  "inputs": {
    "table": "PRIS111",
    "format": "JSON"
  }
}
```

### Danish consumer price index, most recent months

`finance.statistics_denmark_inflation.get` · `GET /v1/data/PRIS111/JSONSTAT` · passed 3/3 live tests, ~1162 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lang` | no | string |  |
| `VAREGR` | yes | string | `"000000"` |
| `ENHED` | yes | string | `"100"` |
| `Tid` | yes | string | `"(-n+3)"` |

Example:

```json
{
  "action": "finance.statistics_denmark_inflation.get",
  "inputs": {
    "VAREGR": "000000",
    "ENHED": "100",
    "Tid": "(-n+3)"
  }
}
```

### Daily Danish krone exchange rate for a currency

`finance.statistics_denmark_fx.get` · `GET /v1/data/DNVALD/JSONSTAT` · passed 3/3 live tests, ~1837 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `lang` | no | string |  |
| `VALUTA` | yes | string | `"USD"` |
| `KURTYP` | yes | string | `"KBH"` |
| `Tid` | yes | string | `"(-n+5)"` |

Example:

```json
{
  "action": "finance.statistics_denmark_fx.get",
  "inputs": {
    "VALUTA": "USD",
    "KURTYP": "KBH",
    "Tid": "(-n+5)"
  }
}
```

## Site map

Crawled 3 page(s) on https://www.dst.dk.
Forms found: 3 (3 search).

