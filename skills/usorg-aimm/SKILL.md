# Atlanta Institute of Music and Media

The official website of Atlanta Institute of Music and Media: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://aimm.edu
- **API:** https://aimm.edu/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Atlanta Institute of Music and Media

`business.usorg_aimm_news.search` · `GET /posts` · passed 3/3 live tests, ~2033 ms

Latest news, announcements and notices published on the official website of Atlanta Institute of Music and Media, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_aimm_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Atlanta Institute of Music and Media

`business.usorg_aimm_pages.search` · `GET /pages` · passed 3/3 live tests, ~2046 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Atlanta Institute of Music and Media.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_aimm_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Atlanta Institute of Music and M…

`business.usorg_aimm_search.search` · `GET /search` · passed 3/3 live tests, ~1558 ms

Search all news and pages on the official website of Atlanta Institute of Music and Media and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"certification"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_aimm_search.search",
  "inputs": {
    "search": "certification",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://aimm.edu.
Publishes llms.txt.

