# The Health Museum

The official website of The Health Museum: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://thehealthmuseum.org
- **API:** https://thehealthmuseum.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 5s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from The Health Museum

`social.usnonprofit_thehealt_news.search` · `GET /posts` · passed 3/3 live tests, ~658 ms

Latest news, announcements and notices published on the official website of The Health Museum, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_thehealt_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of The Health Museum

`social.usnonprofit_thehealt_pages.search` · `GET /pages` · passed 3/3 live tests, ~2835 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of The Health Museum.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_thehealt_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of The Health Museum

`social.usnonprofit_thehealt_search.search` · `GET /search` · passed 3/3 live tests, ~1952 ms

Search all news and pages on the official website of The Health Museum and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"possibility"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_thehealt_search.search",
  "inputs": {
    "search": "possibility",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://thehealthmuseum.org.

