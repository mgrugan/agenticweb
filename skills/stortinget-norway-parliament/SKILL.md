# Norwegian Parliament (Stortinget) Open Data

Norwegian parliament data: sessions, parties, committees and representatives for a parliamentary period.

- **Category:** government
- **Website:** https://data.stortinget.no/
- **API:** https://data.stortinget.no
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### List parliamentary sessions with their dates

`government.stortinget_norway_pa_parliament.get` · `GET /eksport/sesjoner` · passed 3/3 live tests, ~281 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"json"` |

Example:

```json
{
  "action": "government.stortinget_norway_pa_parliament.get",
  "inputs": {
    "format": "json"
  }
}
```

### List parties represented in a session

`government.stortinget_norway_pa_parliament2.get` · `GET /eksport/partier` · passed 3/3 live tests, ~430 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"json"` |
| `sesjonid` | no | string |  |

Example:

```json
{
  "action": "government.stortinget_norway_pa_parliament2.get",
  "inputs": {
    "format": "json"
  }
}
```

### List standing committees in a session

`government.stortinget_norway_pa_parliament3.get` · `GET /eksport/komiteer` · passed 3/3 live tests, ~349 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"json"` |
| `sesjonid` | no | string |  |

Example:

```json
{
  "action": "government.stortinget_norway_pa_parliament3.get",
  "inputs": {
    "format": "json"
  }
}
```

### List members of parliament for a parliamentary period

`government.stortinget_norway_pa_parliament4.get` · `GET /eksport/representanter` · passed 3/3 live tests, ~365 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"json"` |
| `stortingsperiodeid` | no | string |  |

Example:

```json
{
  "action": "government.stortinget_norway_pa_parliament4.get",
  "inputs": {
    "format": "json"
  }
}
```

## Site map

Crawled 3 page(s) on https://data.stortinget.no.

