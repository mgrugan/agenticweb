# Habitat for Humanity of Greater Indianapolis

The official website of Habitat for Humanity of Greater Indianapolis: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://indyhabitat.org
- **API:** https://indyhabitat.org/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Habitat for Humanity of Greater Indianapolis

`social.usnonprofit_indyhabi_news.search` · `GET /posts` · passed 3/3 live tests, ~1142 ms

Latest news, announcements and notices published on the official website of Habitat for Humanity of Greater Indianapolis, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_indyhabi_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Habitat for Humanity of Greater Indiana…

`social.usnonprofit_indyhabi_pages.search` · `GET /pages` · passed 3/3 live tests, ~1019 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Habitat for Humanity of Greater Indianapolis.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_indyhabi_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Habitat for Humanity of Greater …

`social.usnonprofit_indyhabi_search.search` · `GET /search` · passed 3/3 live tests, ~943 ms

Search all news and pages on the official website of Habitat for Humanity of Greater Indianapolis and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"habitat"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_indyhabi_search.search",
  "inputs": {
    "search": "habitat",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://indyhabitat.org.

