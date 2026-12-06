# Brooklyn Prospect Charter School-Csd 15

The official website of Brooklyn Prospect Charter School-Csd 15 (Brooklyn, NY): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.brooklynprospect.org
- **API:** https://www.brooklynprospect.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Brooklyn Prospect Charter School-Csd 15

`education.usk12_brooklynprospe_news.search` · `GET /posts` · passed 3/3 live tests, ~4079 ms

Latest news, announcements and notices published on the official website of Brooklyn Prospect Charter School-Csd 15 (Brooklyn, NY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_brooklynprospe_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Brooklyn Prospect Charter School-Csd 15

`education.usk12_brooklynprospe_pages.search` · `GET /pages` · passed 3/3 live tests, ~5958 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Brooklyn Prospect Charter School-Csd 15 (Brooklyn, NY).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_brooklynprospe_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

## Site map

Crawled 0 page(s) on https://www.brooklynprospect.org.

## Not used

- `/search`: failed live test: empty list

