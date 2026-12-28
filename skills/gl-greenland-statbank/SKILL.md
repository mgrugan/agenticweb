# Statistics Greenland StatBank (PxWeb)

Browse and search statistics tables from Statistics Greenland.

- **Category:** data
- **Website:** https://bank.stat.gl/
- **API:** https://bank.stat.gl
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### List subject areas

`data.gl_greenland_statban_pxweb.get` · `GET /api/v1/en/Greenland/` · passed 3/3 live tests, ~1304 ms

Example:

```json
{
  "action": "data.gl_greenland_statban_pxweb.get",
  "inputs": {}
}
```

### Search tables by word

`data.gl_greenland_statban_pxweb.search` · `GET /api/v1/en/Greenland` · passed 3/3 live tests, ~1420 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"population"` |

Example:

```json
{
  "action": "data.gl_greenland_statban_pxweb.search",
  "inputs": {
    "query": "population"
  }
}
```

## Site map

Crawled 3 page(s) on https://bank.stat.gl.
Forms found: 3 (0 search).
Publishes llms.txt.

