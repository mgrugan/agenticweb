# Laban/Bartenieff Institute of Movement Studies

The official website of Laban/Bartenieff Institute of Movement Studies: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://labaninstitute.org
- **API:** https://labaninstitute.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Laban/Bartenieff Institute of Movement Stu…

`business.usorg_labaninstitute_news.search` · `GET /posts` · passed 3/3 live tests, ~640 ms

Latest news, announcements and notices published on the official website of Laban/Bartenieff Institute of Movement Studies, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_labaninstitute_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Laban/Bartenieff Institute of Movement …

`business.usorg_labaninstitute_pages.search` · `GET /pages` · passed 3/3 live tests, ~477 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Laban/Bartenieff Institute of Movement Studies.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_labaninstitute_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Laban/Bartenieff Institute of Mo…

`business.usorg_labaninstitute_search.search` · `GET /search` · passed 3/3 live tests, ~717 ms

Search all news and pages on the official website of Laban/Bartenieff Institute of Movement Studies and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"community"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_labaninstitute_search.search",
  "inputs": {
    "search": "community",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://labaninstitute.org.

