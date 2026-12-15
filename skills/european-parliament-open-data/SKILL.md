# European Parliament Open Data

European Parliament data: current MEPs, plenary documents, adopted texts and meetings by year.

- **Category:** government
- **Website:** https://data.europarl.europa.eu/en/developer-corner/opendata-api
- **API:** https://data.europarl.europa.eu
- **robots.txt:** 1 rules apply, crawl delay 2s
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List current Members of the European Parliament

`government.european_parliament_parliament.get` · `GET /api/v2/meps/show-current` · passed 3/3 live tests, ~636 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"application/ld+json"` |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "government.european_parliament_parliament.get",
  "inputs": {
    "format": "application/ld+json",
    "limit": 5
  }
}
```

### List texts adopted by the European Parliament in a year

`government.european_parliament_legislation.list` · `GET /api/v2/adopted-texts` · passed 3/3 live tests, ~1388 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"application/ld+json"` |
| `year` | no | integer |  |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "government.european_parliament_legislation.list",
  "inputs": {
    "format": "application/ld+json",
    "limit": 5
  }
}
```

### List plenary meetings in a year

`government.european_parliament_parliament.list` · `GET /api/v2/meetings` · passed 3/3 live tests, ~2558 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `format` | yes | string | `"application/ld+json"` |
| `year` | no | integer |  |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "government.european_parliament_parliament.list",
  "inputs": {
    "format": "application/ld+json",
    "limit": 5
  }
}
```

### Get one MEP's profile, memberships and contact details

`government.european_parliament_parliament2.get` · `GET /api/v2/meps/{mepId}` · passed 3/3 live tests, ~103 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `mepId` | yes | integer | `197490` |
| `format` | yes | string | `"application/ld+json"` |

Example:

```json
{
  "action": "government.european_parliament_parliament2.get",
  "inputs": {
    "mepId": 197490,
    "format": "application/ld+json"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.europarl.europa.eu.

