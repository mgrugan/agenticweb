# American Society of Architectural Illustrators

The official website of American Society of Architectural Illustrators: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://asai.org
- **API:** https://asai.org/wp-json/wp/v2
- **robots.txt:** 8 rules apply, crawl delay 10s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from American Society of Architectural Illustra…

`social.usnonprofit_asai_news.search` · `GET /posts` · passed 3/3 live tests, ~3103 ms

Latest news, announcements and notices published on the official website of American Society of Architectural Illustrators, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_asai_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of American Society of Architectural Illus…

`social.usnonprofit_asai_pages.search` · `GET /pages` · passed 3/3 live tests, ~3536 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of American Society of Architectural Illustrators.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_asai_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of American Society of Architectura…

`social.usnonprofit_asai_search.search` · `GET /search` · passed 3/3 live tests, ~3021 ms

Search all news and pages on the official website of American Society of Architectural Illustrators and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"signature"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_asai_search.search",
  "inputs": {
    "search": "signature",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://asai.org.

