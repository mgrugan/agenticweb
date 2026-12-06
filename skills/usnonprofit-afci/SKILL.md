# Ambassadors for Christ International - USA

The official website of Ambassadors for Christ International - USA: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://afci.us
- **API:** https://afci.us/wp-json/wp/v2
- **robots.txt:** 1 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Ambassadors for Christ International - USA

`social.usnonprofit_afci_news.search` · `GET /posts` · passed 3/3 live tests, ~1077 ms

Latest news, announcements and notices published on the official website of Ambassadors for Christ International - USA, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_afci_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Ambassadors for Christ International - USA

`social.usnonprofit_afci_pages.search` · `GET /pages` · passed 3/3 live tests, ~1181 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Ambassadors for Christ International - USA.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_afci_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Ambassadors for Christ Internati…

`social.usnonprofit_afci_search.search` · `GET /search` · passed 3/3 live tests, ~1226 ms

Search all news and pages on the official website of Ambassadors for Christ International - USA and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"invisible"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_afci_search.search",
  "inputs": {
    "search": "invisible",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://afci.us.

