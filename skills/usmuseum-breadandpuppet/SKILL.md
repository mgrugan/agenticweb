# Bread And Puppet Theatre

The official website of Bread And Puppet Theatre: latest news and announcements, information pages and site-wide search.

- **Category:** places
- **Website:** https://www.breadandpuppet.org
- **API:** https://www.breadandpuppet.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Bread And Puppet Theatre

`places.usmuseum_breadandpup_news.search` · `GET /posts` · passed 3/3 live tests, ~1077 ms

Latest news, announcements and notices published on the official website of Bread And Puppet Theatre, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_breadandpup_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Bread And Puppet Theatre

`places.usmuseum_breadandpup_pages.search` · `GET /pages` · passed 3/3 live tests, ~460 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Bread And Puppet Theatre.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "places.usmuseum_breadandpup_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Bread And Puppet Theatre

`places.usmuseum_breadandpup_search.search` · `GET /search` · passed 3/3 live tests, ~883 ms

Search all news and pages on the official website of Bread And Puppet Theatre and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"apprenticeships"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "places.usmuseum_breadandpup_search.search",
  "inputs": {
    "search": "apprenticeships",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.breadandpuppet.org.

