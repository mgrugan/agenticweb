# Illinois Holocaust Museum and Education Center

The official website of Illinois Holocaust Museum and Education Center: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.ilholocaustmuseum.org
- **API:** https://www.ilholocaustmuseum.org/wp-json/wp/v2
- **robots.txt:** 5 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Illinois Holocaust Museum and Education Ce…

`social.usnonprofit_ilholoca_news.search` · `GET /posts` · passed 3/3 live tests, ~1167 ms

Latest news, announcements and notices published on the official website of Illinois Holocaust Museum and Education Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ilholoca_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Illinois Holocaust Museum and Education…

`social.usnonprofit_ilholoca_pages.search` · `GET /pages` · passed 3/3 live tests, ~604 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Illinois Holocaust Museum and Education Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_ilholoca_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Illinois Holocaust Museum and Ed…

`social.usnonprofit_ilholoca_search.search` · `GET /search` · passed 3/3 live tests, ~1460 ms

Search all news and pages on the official website of Illinois Holocaust Museum and Education Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"holocaust"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_ilholoca_search.search",
  "inputs": {
    "search": "holocaust",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.ilholocaustmuseum.org.

