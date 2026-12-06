# Dover-Foxcroft Historical Society, Maine

The official website of Dover-Foxcroft Historical Society, Maine: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.dover-foxcrofthistoricalsociety.org
- **API:** https://www.dover-foxcrofthistoricalsociety.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Dover-Foxcroft Historical Society, Maine

`social.usnonprofit_dover_fo_news.search` · `GET /posts` · passed 3/3 live tests, ~2610 ms

Latest news, announcements and notices published on the official website of Dover-Foxcroft Historical Society, Maine, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_dover_fo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Dover-Foxcroft Historical Societ…

`social.usnonprofit_dover_fo_search.search` · `GET /search` · passed 3/3 live tests, ~3361 ms

Search all news and pages on the official website of Dover-Foxcroft Historical Society, Maine and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"members"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_dover_fo_search.search",
  "inputs": {
    "search": "members",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.dover-foxcrofthistoricalsociety.org.

## Not used

- `/pages`: failed live test: timeout

