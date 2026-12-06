# American Association of Oral and Maxillofacial Surgeons

The official website of American Association of Oral and Maxillofacial Surgeons: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://aaoms.org
- **API:** https://aaoms.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Association of Oral and Maxillofa…

`social.usnonprofit_aaoms_news.search` · `GET /posts` · passed 3/3 live tests, ~2585 ms

Latest news, announcements and notices published on the official website of American Association of Oral and Maxillofacial Surgeons, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aaoms_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Association of Oral and Maxill…

`social.usnonprofit_aaoms_pages.search` · `GET /pages` · passed 3/3 live tests, ~3131 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Association of Oral and Maxillofacial Surgeons.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_aaoms_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Association of Oral and…

`social.usnonprofit_aaoms_search.search` · `GET /search` · passed 3/3 live tests, ~3379 ms

Search all news and pages on the official website of American Association of Oral and Maxillofacial Surgeons and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"president"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_aaoms_search.search",
  "inputs": {
    "search": "president",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://aaoms.org.

