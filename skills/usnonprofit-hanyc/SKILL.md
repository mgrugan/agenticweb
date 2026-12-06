# Hotel Association of New York City

The official website of Hotel Association of New York City: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://hanyc.org
- **API:** https://hanyc.org/wp-json/wp/v2
- **robots.txt:** 551 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Hotel Association of New York City

`social.usnonprofit_hanyc_news.search` · `GET /posts` · passed 3/3 live tests, ~1186 ms

Latest news, announcements and notices published on the official website of Hotel Association of New York City, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_hanyc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Hotel Association of New York City

`social.usnonprofit_hanyc_pages.search` · `GET /pages` · passed 3/3 live tests, ~746 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Hotel Association of New York City.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_hanyc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Hotel Association of New York City

`social.usnonprofit_hanyc_search.search` · `GET /search` · passed 3/3 live tests, ~1142 ms

Search all news and pages on the official website of Hotel Association of New York City and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"spotlight"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_hanyc_search.search",
  "inputs": {
    "search": "spotlight",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://hanyc.org.

