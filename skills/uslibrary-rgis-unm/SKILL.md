# New Mexico RGIS

The official website of New Mexico RGIS: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://rgis.unm.edu
- **API:** https://rgis.unm.edu/wp-json/wp/v2
- **robots.txt:** 4 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from New Mexico RGIS

`education.uslibrary_rgis_unm_news.search` · `GET /posts` · passed 3/3 live tests, ~1635 ms

Latest news, announcements and notices published on the official website of New Mexico RGIS, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_rgis_unm_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of New Mexico RGIS

`education.uslibrary_rgis_unm_pages.search` · `GET /pages` · passed 3/3 live tests, ~449 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of New Mexico RGIS.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_rgis_unm_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of New Mexico RGIS

`education.uslibrary_rgis_unm_search.search` · `GET /search` · passed 3/3 live tests, ~144 ms

Search all news and pages on the official website of New Mexico RGIS and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"funding"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.uslibrary_rgis_unm_search.search",
  "inputs": {
    "search": "funding",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://rgis.unm.edu.

