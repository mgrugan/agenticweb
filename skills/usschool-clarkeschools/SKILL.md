# Clarke Schools for Hearing and Speech

The official website of Clarke Schools for Hearing and Speech: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.clarkeschools.org
- **API:** https://www.clarkeschools.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Clarke Schools for Hearing and Speech

`education.usschool_clarkeschoo_news.search` · `GET /posts` · passed 3/3 live tests, ~1227 ms

Latest news, announcements and notices published on the official website of Clarke Schools for Hearing and Speech, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_clarkeschoo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Clarke Schools for Hearing and Speech

`education.usschool_clarkeschoo_pages.search` · `GET /pages` · passed 3/3 live tests, ~1060 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Clarke Schools for Hearing and Speech.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_clarkeschoo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Clarke Schools for Hearing and S…

`education.usschool_clarkeschoo_search.search` · `GET /search` · passed 3/3 live tests, ~1125 ms

Search all news and pages on the official website of Clarke Schools for Hearing and Speech and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"mainstream"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_clarkeschoo_search.search",
  "inputs": {
    "search": "mainstream",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.clarkeschools.org.

