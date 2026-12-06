# Montcalm Public Employees Credit Union

The official website of Montcalm Public Employees Credit Union (Edmore, MI): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://mpecreditunion.com
- **API:** https://mpecreditunion.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Montcalm Public Employees Credit Union

`finance.uscu_mpecreditunion_news.search` · `GET /posts` · passed 3/3 live tests, ~1072 ms

Latest news, announcements and notices published on the official website of Montcalm Public Employees Credit Union (Edmore, MI), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_mpecreditunion_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Montcalm Public Employees Credit Union

`finance.uscu_mpecreditunion_pages.search` · `GET /pages` · passed 3/3 live tests, ~2464 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Montcalm Public Employees Credit Union (Edmore, MI).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_mpecreditunion_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Montcalm Public Employees Credit…

`finance.uscu_mpecreditunion_search.search` · `GET /search` · passed 3/3 live tests, ~1542 ms

Search all news and pages on the official website of Montcalm Public Employees Credit Union (Edmore, MI) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"spoofing"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_mpecreditunion_search.search",
  "inputs": {
    "search": "spoofing",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://mpecreditunion.com.

