# Amani Public Charter School

The official website of Amani Public Charter School (Mount Vernon, NY): latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.amanicharter.org
- **API:** https://www.amanicharter.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Amani Public Charter School

`education.usk12_amanicharter_news.search` · `GET /posts` · passed 3/3 live tests, ~2534 ms

Latest news, announcements and notices published on the official website of Amani Public Charter School (Mount Vernon, NY), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_amanicharter_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Amani Public Charter School

`education.usk12_amanicharter_pages.search` · `GET /pages` · passed 3/3 live tests, ~3166 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Amani Public Charter School (Mount Vernon, NY).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usk12_amanicharter_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Amani Public Charter School

`education.usk12_amanicharter_search.search` · `GET /search` · passed 3/3 live tests, ~3953 ms

Search all news and pages on the official website of Amani Public Charter School (Mount Vernon, NY) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"programa"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usk12_amanicharter_search.search",
  "inputs": {
    "search": "programa",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.amanicharter.org.

