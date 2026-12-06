# Erdheim-Chester Disease Global Alliance

The official website of Erdheim-Chester Disease Global Alliance: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.erdheim-chester.org
- **API:** https://www.erdheim-chester.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Erdheim-Chester Disease Global Alliance

`social.usnonprofit_erdheim_news.search` · `GET /posts` · passed 3/3 live tests, ~1042 ms

Latest news, announcements and notices published on the official website of Erdheim-Chester Disease Global Alliance, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_erdheim_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Erdheim-Chester Disease Global A…

`social.usnonprofit_erdheim_search.search` · `GET /search` · passed 3/3 live tests, ~1151 ms

Search all news and pages on the official website of Erdheim-Chester Disease Global Alliance and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"unanswered"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_erdheim_search.search",
  "inputs": {
    "search": "unanswered",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.erdheim-chester.org.

## Not used

- `/pages`: failed live test: HTTP 500

