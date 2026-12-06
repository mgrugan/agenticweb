# Brooklyn School of Inquiry

The official website of Brooklyn School of Inquiry: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://bsi686.org
- **API:** https://bsi686.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Brooklyn School of Inquiry

`education.usschool_bsi686_news.search` · `GET /posts` · passed 3/3 live tests, ~1001 ms

Latest news, announcements and notices published on the official website of Brooklyn School of Inquiry, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_bsi686_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Brooklyn School of Inquiry

`education.usschool_bsi686_pages.search` · `GET /pages` · passed 3/3 live tests, ~1059 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Brooklyn School of Inquiry.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_bsi686_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Brooklyn School of Inquiry

`education.usschool_bsi686_search.search` · `GET /search` · passed 3/3 live tests, ~1225 ms

Search all news and pages on the official website of Brooklyn School of Inquiry and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"kindergarten"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_bsi686_search.search",
  "inputs": {
    "search": "kindergarten",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://bsi686.org.

