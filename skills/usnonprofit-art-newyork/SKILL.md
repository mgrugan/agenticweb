# Alliance of Resident Theatres/New York

The official website of Alliance of Resident Theatres/New York: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.art-newyork.org
- **API:** https://www.art-newyork.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Alliance of Resident Theatres/New York

`social.usnonprofit_art_newy_news.search` · `GET /posts` · passed 3/3 live tests, ~1220 ms

Latest news, announcements and notices published on the official website of Alliance of Resident Theatres/New York, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_art_newy_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Alliance of Resident Theatres/New York

`social.usnonprofit_art_newy_pages.search` · `GET /pages` · passed 3/3 live tests, ~932 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Alliance of Resident Theatres/New York.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_art_newy_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Alliance of Resident Theatres/Ne…

`social.usnonprofit_art_newy_search.search` · `GET /search` · passed 3/3 live tests, ~1098 ms

Search all news and pages on the official website of Alliance of Resident Theatres/New York and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"theatres"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_art_newy_search.search",
  "inputs": {
    "search": "theatres",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.art-newyork.org.
Publishes llms.txt.

