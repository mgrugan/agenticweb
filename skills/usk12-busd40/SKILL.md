# Baboquivari Unified School District #40 (4412)

The official website of Baboquivari Unified School District #40 (4412) (Sells, AZ): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.busd40.org
- **API:** https://www.busd40.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Baboquivari Unified School District #40 (4…

`education.usk12_busd40_news.search` · `GET /posts` · passed 3/3 live tests, ~6357 ms

Latest news, announcements and notices published on the official website of Baboquivari Unified School District #40 (4412) (Sells, AZ), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_busd40_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Baboquivari Unified School District #40…

`education.usk12_busd40_pages.search` · `GET /pages` · passed 3/3 live tests, ~6419 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Baboquivari Unified School District #40 (4412) (Sells, AZ).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_busd40_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Baboquivari Unified School Distr…

`education.usk12_busd40_search.search` · `GET /search` · passed 3/3 live tests, ~7232 ms

Search all news and pages on the official website of Baboquivari Unified School District #40 (4412) (Sells, AZ) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"strategic"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_busd40_search.search",
  "inputs": {
    "search": "strategic",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.busd40.org.

