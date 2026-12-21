# Armenia ArmStatBank (PxWeb)

Browse and search statistics tables from the Statistical Committee of Armenia.

- **Category:** data
- **Website:** https://statbank.armstat.am/
- **API:** https://statbank.armstat.am
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-21 by site-agent 0.1.0. No login or API key needed.

## Actions

### List subject areas

`data.am_armenia_armstatba_pxweb.get` · `GET /api/v1/en/ArmStatBank/` · passed 3/3 live tests, ~1011 ms

Example:

```json
{
  "action": "data.am_armenia_armstatba_pxweb.get",
  "inputs": {}
}
```

### Search tables by word

`data.am_armenia_armstatba_pxweb.search` · `GET /api/v1/en/ArmStatBank` · passed 3/3 live tests, ~1109 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"population"` |

Example:

```json
{
  "action": "data.am_armenia_armstatba_pxweb.search",
  "inputs": {
    "query": "population"
  }
}
```

## Site map

Crawled 3 page(s) on https://statbank.armstat.am.
Forms found: 3 (0 search).

