# Sons and Daughters of Oregon Pioneers

The official website of Sons and Daughters of Oregon Pioneers: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://oregonsdop.org
- **API:** https://oregonsdop.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Sons and Daughters of Oregon Pioneers

`social.usnonprofit_oregonsd_news.search` · `GET /posts` · passed 3/3 live tests, ~896 ms

Latest news, announcements and notices published on the official website of Sons and Daughters of Oregon Pioneers, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_oregonsd_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Sons and Daughters of Oregon Pioneers

`social.usnonprofit_oregonsd_pages.search` · `GET /pages` · passed 3/3 live tests, ~1008 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Sons and Daughters of Oregon Pioneers.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_oregonsd_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Sons and Daughters of Oregon Pio…

`social.usnonprofit_oregonsd_search.search` · `GET /search` · passed 3/3 live tests, ~160 ms

Search all news and pages on the official website of Sons and Daughters of Oregon Pioneers and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"pioneer"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_oregonsd_search.search",
  "inputs": {
    "search": "pioneer",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://oregonsdop.org.

