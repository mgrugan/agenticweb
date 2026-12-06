# Rising Above Wrestling

The official website of Rising Above Wrestling: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.rawroc.com
- **API:** https://www.rawroc.com/wp-json/wp/v2
- **robots.txt:** 0 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Rising Above Wrestling

`education.usschool_rawroc_news.search` · `GET /posts` · passed 3/3 live tests, ~1090 ms

Latest news, announcements and notices published on the official website of Rising Above Wrestling, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_rawroc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Rising Above Wrestling

`education.usschool_rawroc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1047 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Rising Above Wrestling.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_rawroc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Rising Above Wrestling

`education.usschool_rawroc_search.search` · `GET /search` · passed 3/3 live tests, ~824 ms

Search all news and pages on the official website of Rising Above Wrestling and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"wrestling"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_rawroc_search.search",
  "inputs": {
    "search": "wrestling",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.rawroc.com.

