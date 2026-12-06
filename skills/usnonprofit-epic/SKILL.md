# Electronic Privacy Information Center

The official website of Electronic Privacy Information Center: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://epic.org
- **API:** https://epic.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Electronic Privacy Information Center

`social.usnonprofit_epic_news.search` · `GET /posts` · passed 3/3 live tests, ~1488 ms

Latest news, announcements and notices published on the official website of Electronic Privacy Information Center, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_epic_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Electronic Privacy Information Center

`social.usnonprofit_epic_pages.search` · `GET /pages` · passed 3/3 live tests, ~1104 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Electronic Privacy Information Center.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_epic_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Electronic Privacy Information C…

`social.usnonprofit_epic_search.search` · `GET /search` · passed 3/3 live tests, ~1043 ms

Search all news and pages on the official website of Electronic Privacy Information Center and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"appropriate"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_epic_search.search",
  "inputs": {
    "search": "appropriate",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://epic.org.

