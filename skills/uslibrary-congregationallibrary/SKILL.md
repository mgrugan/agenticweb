# Congregational Library Massachusetts

The official website of Congregational Library Massachusetts: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://congregationallibrary.org
- **API:** https://congregationallibrary.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Congregational Library Massachusetts

`education.uslibrary_congregati_news.search` · `GET /posts` · passed 3/3 live tests, ~1490 ms

Latest news, announcements and notices published on the official website of Congregational Library Massachusetts, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_congregati_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Congregational Library Massachusetts

`education.uslibrary_congregati_pages.search` · `GET /pages` · passed 3/3 live tests, ~1450 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Congregational Library Massachusetts.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_congregati_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Congregational Library Massachus…

`education.uslibrary_congregati_search.search` · `GET /search` · passed 3/3 live tests, ~1414 ms

Search all news and pages on the official website of Congregational Library Massachusetts and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"rebellion"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.uslibrary_congregati_search.search",
  "inputs": {
    "search": "rebellion",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://congregationallibrary.org.

