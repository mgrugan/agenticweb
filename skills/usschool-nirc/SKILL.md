# Yeshivas Ner Yisroel

The official website of Yeshivas Ner Yisroel: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://www.nirc.edu
- **API:** https://www.nirc.edu/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Yeshivas Ner Yisroel

`education.usschool_nirc_news.search` · `GET /posts` · passed 3/3 live tests, ~1217 ms

Latest news, announcements and notices published on the official website of Yeshivas Ner Yisroel, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_nirc_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Yeshivas Ner Yisroel

`education.usschool_nirc_pages.search` · `GET /pages` · passed 3/3 live tests, ~1736 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Yeshivas Ner Yisroel.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.usschool_nirc_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Yeshivas Ner Yisroel

`education.usschool_nirc_search.search` · `GET /search` · passed 3/3 live tests, ~1063 ms

Search all news and pages on the official website of Yeshivas Ner Yisroel and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"chanukah"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.usschool_nirc_search.search",
  "inputs": {
    "search": "chanukah",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.nirc.edu.

