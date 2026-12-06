# Honor Credit Union

The official website of Honor Credit Union (Berrien Springs, MI): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.honorcu.com
- **API:** https://www.honorcu.com/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Honor Credit Union

`finance.uscu_honorcu_news.search` · `GET /posts` · passed 3/3 live tests, ~1372 ms

Latest news, announcements and notices published on the official website of Honor Credit Union (Berrien Springs, MI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_honorcu_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Honor Credit Union

`finance.uscu_honorcu_pages.search` · `GET /pages` · passed 3/3 live tests, ~1079 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Honor Credit Union (Berrien Springs, MI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_honorcu_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Honor Credit Union

`finance.uscu_honorcu_search.search` · `GET /search` · passed 3/3 live tests, ~1857 ms

Search all news and pages on the official website of Honor Credit Union (Berrien Springs, MI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"allendale"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_honorcu_search.search",
  "inputs": {
    "search": "allendale",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.honorcu.com.
Publishes llms.txt.

