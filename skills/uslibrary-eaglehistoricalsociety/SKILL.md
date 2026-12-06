# Eagle Historical Society

The official website of Eagle Historical Society: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.eaglehistoricalsociety.org
- **API:** https://www.eaglehistoricalsociety.org/wp-json/wp/v2
- **robots.txt:** 36 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Eagle Historical Society

`education.uslibrary_eaglehisto_news.search` · `GET /posts` · passed 3/3 live tests, ~1059 ms

Latest news, announcements and notices published on the official website of Eagle Historical Society, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_eaglehisto_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Eagle Historical Society

`education.uslibrary_eaglehisto_pages.search` · `GET /pages` · passed 3/3 live tests, ~2052 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Eagle Historical Society.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_eaglehisto_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Eagle Historical Society

`education.uslibrary_eaglehisto_search.search` · `GET /search` · passed 3/3 live tests, ~688 ms

Search all news and pages on the official website of Eagle Historical Society and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"membership"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.uslibrary_eaglehisto_search.search",
  "inputs": {
    "search": "membership",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.eaglehistoricalsociety.org.

