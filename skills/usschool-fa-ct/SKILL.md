# Franklin Academy

The official website of Franklin Academy: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://fa-ct.org
- **API:** https://fa-ct.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Franklin Academy

`education.usschool_fa_ct_news.search` · `GET /posts` · passed 3/3 live tests, ~1779 ms

Latest news, announcements and notices published on the official website of Franklin Academy, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_fa_ct_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Franklin Academy

`education.usschool_fa_ct_pages.search` · `GET /pages` · passed 3/3 live tests, ~1514 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Franklin Academy.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_fa_ct_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Franklin Academy

`education.usschool_fa_ct_search.search` · `GET /search` · passed 3/3 live tests, ~1789 ms

Search all news and pages on the official website of Franklin Academy and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"reaccreditation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_fa_ct_search.search",
  "inputs": {
    "search": "reaccreditation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://fa-ct.org.

