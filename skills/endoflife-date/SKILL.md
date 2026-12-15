# endoflife.date

Check support and end-of-life dates for databases, languages and data tools (PostgreSQL, Python, Spark, Airflow and hundreds more) when auditing a data stack.

- **Category:** developer
- **Website:** https://endoflife.date/docs/api
- **API:** https://endoflife.date
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List all tracked product slugs

`developer.endoflife_date_eol.get` · `GET /api/all.json` · passed 3/3 live tests, ~117 ms

Example:

```json
{
  "action": "developer.endoflife_date_eol.get",
  "inputs": {}
}
```

### List release cycles and end-of-life dates for a product

`developer.endoflife_date_eol2.get` · `GET /api/{product}.json` · passed 3/3 live tests, ~41 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `product` | yes | string | `"postgresql"` |

Example:

```json
{
  "action": "developer.endoflife_date_eol2.get",
  "inputs": {
    "product": "postgresql"
  }
}
```

### Get one release cycle of a product

`developer.endoflife_date_eol3.get` · `GET /api/{product}/{cycle}.json` · passed 3/3 live tests, ~144 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `product` | yes | string | `"python"` |
| `cycle` | yes | string | `"3.12"` |

Example:

```json
{
  "action": "developer.endoflife_date_eol3.get",
  "inputs": {
    "product": "python",
    "cycle": "3.12"
  }
}
```

## Site map

Crawled 1 page(s) on https://endoflife.date.

