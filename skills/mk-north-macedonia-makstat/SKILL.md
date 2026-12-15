# North Macedonia MakStat (PxWeb)

Browse and search statistics tables from North Macedonia's State Statistical Office.

- **Category:** data
- **Website:** https://makstat.stat.gov.mk/PXWeb/pxweb/en/MakStat/
- **API:** https://makstat.stat.gov.mk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### List subject areas

`data.mk_north_macedonia_m_pxweb.get` · `GET /PXWeb/api/v1/en/MakStat/` · passed 3/3 live tests, ~1085 ms

Example:

```json
{
  "action": "data.mk_north_macedonia_m_pxweb.get",
  "inputs": {}
}
```

### Search tables by word

`data.mk_north_macedonia_m_pxweb.search` · `GET /PXWeb/api/v1/en/MakStat` · passed 3/3 live tests, ~758 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"population"` |

Example:

```json
{
  "action": "data.mk_north_macedonia_m_pxweb.search",
  "inputs": {
    "query": "population"
  }
}
```

## Site map

Crawled 3 page(s) on https://makstat.stat.gov.mk.
Forms found: 3 (0 search).

