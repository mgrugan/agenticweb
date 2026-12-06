# Oakland Charter Township

The official website of Oakland Charter Township: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.oaklandtownship.org
- **API:** https://www.oaklandtownship.org/wp-json/wp/v2
- **robots.txt:** no rules for us (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Oakland Charter Township

`government.uscity_oaklandtownsh_news.search` · `GET /posts` · passed 3/3 live tests, ~1254 ms

Latest news, announcements and notices published on the official website of Oakland Charter Township, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_oaklandtownsh_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Oakland Charter Township

`government.uscity_oaklandtownsh_pages.search` · `GET /pages` · passed 3/3 live tests, ~1078 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Oakland Charter Township.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_oaklandtownsh_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Oakland Charter Township

`government.uscity_oaklandtownsh_search.search` · `GET /search` · passed 3/3 live tests, ~1049 ms

Search all news and pages on the official website of Oakland Charter Township and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"november"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_oaklandtownsh_search.search",
  "inputs": {
    "search": "november",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.oaklandtownship.org.

