# UCLA Institute for Research on Labor and Employment Library

The official website of UCLA Institute for Research on Labor and Employment Library: latest news and announcements, information pages and site-wide search.

- **Category:** education
- **Website:** https://irle.ucla.edu
- **API:** https://irle.ucla.edu/wp-json/wp/v2
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from UCLA Institute for Research on Labor and E…

`education.uslibrary_irle_ucla_news.search` · `GET /posts` · passed 3/3 live tests, ~1455 ms

Latest news, announcements and notices published on the official website of UCLA Institute for Research on Labor and Employment Library, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_irle_ucla_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of UCLA Institute for Research on Labor an…

`education.uslibrary_irle_ucla_pages.search` · `GET /pages` · passed 3/3 live tests, ~1164 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of UCLA Institute for Research on Labor and Employment Library.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "education.uslibrary_irle_ucla_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of UCLA Institute for Research on L…

`education.uslibrary_irle_ucla_search.search` · `GET /search` · passed 3/3 live tests, ~1035 ms

Search all news and pages on the official website of UCLA Institute for Research on Labor and Employment Library and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"millions"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "education.uslibrary_irle_ucla_search.search",
  "inputs": {
    "search": "millions",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://irle.ucla.edu.

