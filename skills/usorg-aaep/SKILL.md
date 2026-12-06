# American Association of Equine Practitioners

The official website of American Association of Equine Practitioners: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://aaep.org
- **API:** https://aaep.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Association of Equine Practitioners

`business.usorg_aaep_news.search` · `GET /posts` · passed 3/3 live tests, ~2944 ms

Latest news, announcements and notices published on the official website of American Association of Equine Practitioners, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_aaep_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Association of Equine Practiti…

`business.usorg_aaep_pages.search` · `GET /pages` · passed 3/3 live tests, ~3985 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Association of Equine Practitioners.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_aaep_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Association of Equine P…

`business.usorg_aaep_search.search` · `GET /search` · passed 3/3 live tests, ~1995 ms

Search all news and pages on the official website of American Association of Equine Practitioners and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"understanding"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_aaep_search.search",
  "inputs": {
    "search": "understanding",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://aaep.org.

