# Arkansas Hunger Relief Alliance

The official website of Arkansas Hunger Relief Alliance: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://www.arhungeralliance.org
- **API:** https://www.arhungeralliance.org/wp-json/wp/v2
- **robots.txt:** 6 rules apply, crawl delay 3s
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Arkansas Hunger Relief Alliance

`social.usnonprofit_arhunger_news.search` · `GET /posts` · passed 3/3 live tests, ~1503 ms

Latest news, announcements and notices published on the official website of Arkansas Hunger Relief Alliance, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_arhunger_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Arkansas Hunger Relief Alliance

`social.usnonprofit_arhunger_pages.search` · `GET /pages` · passed 3/3 live tests, ~1126 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Arkansas Hunger Relief Alliance.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_arhunger_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Arkansas Hunger Relief Alliance

`social.usnonprofit_arhunger_search.search` · `GET /search` · passed 3/3 live tests, ~1222 ms

Search all news and pages on the official website of Arkansas Hunger Relief Alliance and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"arkansas"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_arhunger_search.search",
  "inputs": {
    "search": "arkansas",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.arhungeralliance.org.

