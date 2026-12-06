# Riley Township

The official website of Riley Township (Dewitt, MI): latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.rileytwpmi.gov
- **API:** https://www.rileytwpmi.gov/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Riley Township

`government.usgov_rileytwpmi_news.search` · `GET /posts` · passed 3/3 live tests, ~4741 ms

Latest news, announcements and notices published on the official website of Riley Township (Dewitt, MI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.usgov_rileytwpmi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.rileytwpmi.gov.

## Not used

- `/pages`: failed live test: HTTP 403
- `/search`: failed live test: HTTP 403

