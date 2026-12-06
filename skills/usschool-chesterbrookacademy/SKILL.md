# Chesterbrook Academy

The official website of Chesterbrook Academy: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.chesterbrookacademy.com
- **API:** https://www.chesterbrookacademy.com/wp-json/wp/v2
- **robots.txt:** 14 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Chesterbrook Academy

`education.usschool_chesterbroo_news.search` · `GET /posts` · passed 3/3 live tests, ~927 ms

Latest news, announcements and notices published on the official website of Chesterbrook Academy, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_chesterbroo_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Chesterbrook Academy

`education.usschool_chesterbroo_pages.search` · `GET /pages` · passed 3/3 live tests, ~1114 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Chesterbrook Academy.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_chesterbroo_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Chesterbrook Academy

`education.usschool_chesterbroo_search.search` · `GET /search` · passed 3/3 live tests, ~994 ms

Search all news and pages on the official website of Chesterbrook Academy and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"preschoolers"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_chesterbroo_search.search",
  "inputs": {
    "search": "preschoolers",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.chesterbrookacademy.com.

