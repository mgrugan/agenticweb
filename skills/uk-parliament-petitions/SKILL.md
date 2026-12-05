# UK Parliament Petitions

Petitions to the UK Parliament with signature counts, government responses and debate dates.

- **Category:** government
- **Website:** https://petition.parliament.uk/help
- **API:** https://petition.parliament.uk
- **robots.txt:** 15 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List petitions by state

`government.uk_parliament_petiti_petitions.get` · `GET /petitions.json` · passed 3/3 live tests, ~564 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `state` | yes | string | `"open"` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "government.uk_parliament_petiti_petitions.get",
  "inputs": {
    "state": "open"
  }
}
```

## Site map

Crawled 3 page(s) on https://petition.parliament.uk.
Forms found: 5 (2 search).

