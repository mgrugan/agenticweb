# Gilda's Club Westchester

The official website of Gilda's Club Westchester: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://gildasclubwestchester.org
- **API:** https://gildasclubwestchester.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Gilda's Club Westchester

`social.usnonprofit_gildascl_news.search` · `GET /posts` · passed 3/3 live tests, ~1728 ms

Latest news, announcements and notices published on the official website of Gilda's Club Westchester, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_gildascl_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Gilda's Club Westchester

`social.usnonprofit_gildascl_pages.search` · `GET /pages` · passed 3/3 live tests, ~916 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Gilda's Club Westchester.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_gildascl_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Gilda's Club Westchester

`social.usnonprofit_gildascl_search.search` · `GET /search` · passed 3/3 live tests, ~1876 ms

Search all news and pages on the official website of Gilda's Club Westchester and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"laughter"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_gildascl_search.search",
  "inputs": {
    "search": "laughter",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://gildasclubwestchester.org.

