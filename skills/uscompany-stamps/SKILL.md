# stamps.com

The official website of stamps.com: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://www.stamps.com
- **API:** https://www.stamps.com/wp-json/wp/v2
- **robots.txt:** 14 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from stamps.com

`business.uscompany_stamps_news.search` · `GET /posts` · passed 3/3 live tests, ~2470 ms

Latest news, announcements and notices published on the official website of stamps.com, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.uscompany_stamps_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of stamps.com

`business.uscompany_stamps_pages.search` · `GET /pages` · passed 3/3 live tests, ~3067 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of stamps.com.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.uscompany_stamps_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of stamps.com

`business.uscompany_stamps_search.search` · `GET /search` · passed 3/3 live tests, ~1958 ms

Search all news and pages on the official website of stamps.com and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"deforestation"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.uscompany_stamps_search.search",
  "inputs": {
    "search": "deforestation",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.stamps.com.
Publishes llms.txt.

