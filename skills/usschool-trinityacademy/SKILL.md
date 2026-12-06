# Trinity Academy of Raleigh

The official website of Trinity Academy of Raleigh: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://trinityacademy.com
- **API:** https://trinityacademy.com/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Trinity Academy of Raleigh

`education.usschool_trinityacad_news.search` · `GET /posts` · passed 3/3 live tests, ~1381 ms

Latest news, announcements and notices published on the official website of Trinity Academy of Raleigh, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_trinityacad_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Trinity Academy of Raleigh

`education.usschool_trinityacad_pages.search` · `GET /pages` · passed 3/3 live tests, ~1126 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Trinity Academy of Raleigh.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_trinityacad_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Trinity Academy of Raleigh

`education.usschool_trinityacad_search.search` · `GET /search` · passed 3/3 live tests, ~2322 ms

Search all news and pages on the official website of Trinity Academy of Raleigh and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"second"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_trinityacad_search.search",
  "inputs": {
    "search": "second",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://trinityacademy.com.
Publishes llms.txt.

