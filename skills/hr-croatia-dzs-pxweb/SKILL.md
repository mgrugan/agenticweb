# Croatian Bureau of Statistics (PxWeb)

Browse the Croatian statistics office's databases and the tables inside each one.

- **Category:** data
- **Website:** https://web.dzs.hr/PXWeb/
- **API:** https://web.dzs.hr
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List databases

`data.hr_croatia_dzs_pxweb_pxweb.get` · `GET /PXWeb/api/v1/en/` · passed 3/3 live tests, ~350 ms

Example:

```json
{
  "action": "data.hr_croatia_dzs_pxweb_pxweb.get",
  "inputs": {}
}
```

### Folders in a database

`data.hr_croatia_dzs_pxweb_pxweb2.get` · `GET /PXWeb/api/v1/en/{database}` · passed 3/3 live tests, ~143 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `database` | yes | string | `"Cijene"` |

Example:

```json
{
  "action": "data.hr_croatia_dzs_pxweb_pxweb2.get",
  "inputs": {
    "database": "Cijene"
  }
}
```

## Site map

Crawled 3 page(s) on https://web.dzs.hr.
Forms found: 3 (0 search).

