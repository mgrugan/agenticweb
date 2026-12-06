# Benjamin Banneker Charter Public (District)

The official website of Benjamin Banneker Charter Public (District) (Cambridge, MA): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.banneker.org
- **API:** https://www.banneker.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Benjamin Banneker Charter Public (District)

`education.usk12_banneker_news.search` · `GET /posts` · passed 3/3 live tests, ~2167 ms

Latest news, announcements and notices published on the official website of Benjamin Banneker Charter Public (District) (Cambridge, MA), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_banneker_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Benjamin Banneker Charter Public (Distr…

`education.usk12_banneker_pages.search` · `GET /pages` · passed 3/3 live tests, ~5966 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Benjamin Banneker Charter Public (District) (Cambridge, MA).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_banneker_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Benjamin Banneker Charter Public…

`education.usk12_banneker_search.search` · `GET /search` · passed 3/3 live tests, ~6435 ms

Search all news and pages on the official website of Benjamin Banneker Charter Public (District) (Cambridge, MA) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"applications"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_banneker_search.search",
  "inputs": {
    "search": "applications",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.banneker.org.

