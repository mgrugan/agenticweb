# FBI Wanted

List people and cases on the FBI's public wanted and missing-persons pages.

- **Category:** government
- **Website:** https://www.fbi.gov/wanted/api
- **API:** https://api.fbi.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### List wanted notices

`government.us_fbi_wanted_fbi.get` · `GET /wanted/v1/list` · passed 3/3 live tests, ~38 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `pageSize` | no | integer | `3` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "government.us_fbi_wanted_fbi.get",
  "inputs": {
    "pageSize": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://www.fbi.gov.
Forms found: 7 (4 search).

