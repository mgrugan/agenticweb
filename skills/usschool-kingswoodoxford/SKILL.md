# Kingswood-Oxford School

The official website of Kingswood-Oxford School: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.kingswoodoxford.org
- **API:** https://www.kingswoodoxford.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Kingswood-Oxford School

`education.usschool_kingswoodox_news.search` · `GET /posts` · passed 3/3 live tests, ~3361 ms

Latest news, announcements and notices published on the official website of Kingswood-Oxford School, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_kingswoodox_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Kingswood-Oxford School

`education.usschool_kingswoodox_pages.search` · `GET /pages` · passed 3/3 live tests, ~3841 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Kingswood-Oxford School.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_kingswoodox_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Kingswood-Oxford School

`education.usschool_kingswoodox_search.search` · `GET /search` · passed 3/3 live tests, ~2451 ms

Search all news and pages on the official website of Kingswood-Oxford School and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"establishes"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_kingswoodox_search.search",
  "inputs": {
    "search": "establishes",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.kingswoodoxford.org.

