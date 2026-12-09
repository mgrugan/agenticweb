# FCC Public Inspection Files: Station Search

Find US TV and radio stations by call sign and get their facility ID, community and licensee.

- **Category:** media
- **Website:** https://publicfiles.fcc.gov/developer
- **API:** https://publicfiles.fcc.gov
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-08 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search TV stations by call sign

`media.us_fcc_public_files_broadcast.search` · `GET /api/service/tv/facility/search/{keyword}.json` · passed 3/3 live tests, ~82 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `keyword` | yes | string | `"wnbc"` |

Example:

```json
{
  "action": "media.us_fcc_public_files_broadcast.search",
  "inputs": {
    "keyword": "wnbc"
  }
}
```

## Site map

Crawled 3 page(s) on https://publicfiles.fcc.gov.
Forms found: 4 (0 search).

