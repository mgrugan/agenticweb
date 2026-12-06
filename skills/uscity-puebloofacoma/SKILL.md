# Pueblo of Acoma

The official website of Pueblo of Acoma: latest news and announcements, information pages and site-wide search.

- **Category:** government
- **Website:** https://www.puebloofacoma.org
- **API:** https://www.puebloofacoma.org/wp-json/wp/v2
- **robots.txt:** 15 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Pueblo of Acoma

`government.uscity_puebloofacoma_news.search` · `GET /posts` · passed 3/3 live tests, ~1074 ms

Latest news, announcements and notices published on the official website of Pueblo of Acoma, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_puebloofacoma_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Pueblo of Acoma

`government.uscity_puebloofacoma_pages.search` · `GET /pages` · passed 3/3 live tests, ~1032 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Pueblo of Acoma.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "government.uscity_puebloofacoma_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Pueblo of Acoma

`government.uscity_puebloofacoma_search.search` · `GET /search` · passed 3/3 live tests, ~1105 ms

Search all news and pages on the official website of Pueblo of Acoma and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"public"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "government.uscity_puebloofacoma_search.search",
  "inputs": {
    "search": "public",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.puebloofacoma.org.

