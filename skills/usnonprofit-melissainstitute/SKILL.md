# Melissa Institute for Violence Prevention and Treatment

The official website of Melissa Institute for Violence Prevention and Treatment: latest news and announcements, information pages and site-wide search.

- **Category:** social
- **Website:** https://melissainstitute.org
- **API:** https://melissainstitute.org/wp-json/wp/v2
- **robots.txt:** 2 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Melissa Institute for Violence Prevention …

`social.usnonprofit_melissai_news.search` · `GET /posts` · passed 3/3 live tests, ~1303 ms

Latest news, announcements and notices published on the official website of Melissa Institute for Violence Prevention and Treatment, newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_melissai_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Melissa Institute for Violence Preventi…

`social.usnonprofit_melissai_pages.search` · `GET /pages` · passed 3/3 live tests, ~1125 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Melissa Institute for Violence Prevention and Treatment.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "social.usnonprofit_melissai_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Melissa Institute for Violence P…

`social.usnonprofit_melissai_search.search` · `GET /search` · passed 3/3 live tests, ~1098 ms

Search all news and pages on the official website of Melissa Institute for Violence Prevention and Treatment and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"criminalization"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "social.usnonprofit_melissai_search.search",
  "inputs": {
    "search": "criminalization",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://melissainstitute.org.

