# Sam Gilliam Foundation

The official website of Sam Gilliam Foundation: latest news and announcements, information pages and site-wide search.

- **Category:** business
- **Website:** https://samgilliamfoundation.org
- **API:** https://samgilliamfoundation.org/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Sam Gilliam Foundation

`business.usorg_samgilliamfoun_news.search` · `GET /posts` · passed 3/3 live tests, ~497 ms

Latest news, announcements and notices published on the official website of Sam Gilliam Foundation, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_samgilliamfoun_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Sam Gilliam Foundation

`business.usorg_samgilliamfoun_pages.search` · `GET /pages` · passed 3/3 live tests, ~313 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Sam Gilliam Foundation.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "business.usorg_samgilliamfoun_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Sam Gilliam Foundation

`business.usorg_samgilliamfoun_search.search` · `GET /search` · passed 3/3 live tests, ~675 ms

Search all news and pages on the official website of Sam Gilliam Foundation and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"explosively"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "business.usorg_samgilliamfoun_search.search",
  "inputs": {
    "search": "explosively",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://samgilliamfoundation.org.

