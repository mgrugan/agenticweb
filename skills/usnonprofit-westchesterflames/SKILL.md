# Westchester Flames

The official website of Westchester Flames: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://westchesterflames.com
- **API:** https://westchesterflames.com/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Westchester Flames

`social.usnonprofit_westches_news.search` · `GET /posts` · passed 3/3 live tests, ~2322 ms

Latest news, announcements and notices published on the official website of Westchester Flames, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_westches_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Westchester Flames

`social.usnonprofit_westches_pages.search` · `GET /pages` · passed 3/3 live tests, ~2606 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Westchester Flames.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_westches_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Westchester Flames

`social.usnonprofit_westches_search.search` · `GET /search` · passed 3/3 live tests, ~1528 ms

Search all news and pages on the official website of Westchester Flames and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"experiences"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_westches_search.search",
  "inputs": {
    "search": "experiences",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://westchesterflames.com.

