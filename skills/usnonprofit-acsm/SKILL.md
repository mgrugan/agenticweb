# American College of Sports Medicine

The official website of American College of Sports Medicine: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.acsm.org
- **API:** https://www.acsm.org/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American College of Sports Medicine

`social.usnonprofit_acsm_news.search` · `GET /posts` · passed 3/3 live tests, ~1384 ms

Latest news, announcements and notices published on the official website of American College of Sports Medicine, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_acsm_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.acsm.org.

## Not used

- `/pages`: failed live test: HTTP 403
- `/search`: failed live test: HTTP 403

