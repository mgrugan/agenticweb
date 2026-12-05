# NHL Web

Get National Hockey League standings as of any date.

- **Category:** media
- **Website:** https://api-web.nhle.com/
- **API:** https://api-web.nhle.com
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-05 by site-agent 0.1.0. No login or API key needed.

## Actions

### League standings on a date

`media.us_nhl_web_api_hockey.get` · `GET /v1/standings/{date}` · passed 3/3 live tests, ~634 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `date` | yes | string | `"2024-03-01"` |

Example:

```json
{
  "action": "media.us_nhl_web_api_hockey.get",
  "inputs": {
    "date": "2024-03-01"
  }
}
```

## Site map

Crawled 1 page(s) on https://api-web.nhle.com.

