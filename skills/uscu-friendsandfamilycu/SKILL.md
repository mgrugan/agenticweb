# Friends And Family Credit Union Inc Credit Union

The official website of Friends And Family Credit Union Inc Credit Union (Massillon, OH): latest news and announcements, information pages and site-wide search.

- **Category:** finance
- **Website:** https://www.friendsandfamilycu.com
- **API:** https://www.friendsandfamilycu.com/wp-json/wp/v2
- **robots.txt:** 3 rules apply
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Latest news and announcements from Friends And Family Credit Union Inc Credit…

`finance.uscu_friendsandfamil_news.search` · `GET /posts` · passed 3/3 live tests, ~1592 ms

Latest news, announcements and notices published on the official website of Friends And Family Credit Union Inc Credit Union (Massillon, OH), newest first. Add search words to narrow them down.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_friendsandfamil_news.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Find pages on the official website of Friends And Family Credit Union Inc Cre…

`finance.uscu_friendsandfamil_pages.search` · `GET /pages` · passed 3/3 live tests, ~1388 ms

Find information pages (services, departments, contacts, how-to guides) on the official website of Friends And Family Credit Union Inc Credit Union (Massillon, OH).

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `per_page` | yes | integer | `5` |
| `page` | no | integer |  |
| `_fields` | yes | string | `"id,date,link,title,excerpt"` |

Example:

```json
{
  "action": "finance.uscu_friendsandfamil_pages.search",
  "inputs": {
    "per_page": 5,
    "_fields": "id,date,link,title,excerpt"
  }
}
```

### Search everything on the official website of Friends And Family Credit Union …

`finance.uscu_friendsandfamil_search.search` · `GET /search` · passed 3/3 live tests, ~1878 ms

Search all news and pages on the official website of Friends And Family Credit Union Inc Credit Union (Massillon, OH) and get matching titles with links.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | yes | string | `"christmas"` |
| `per_page` | yes | integer | `5` |

Example:

```json
{
  "action": "finance.uscu_friendsandfamil_search.search",
  "inputs": {
    "search": "christmas",
    "per_page": 5
  }
}
```

## Site map

Crawled 0 page(s) on https://www.friendsandfamilycu.com.

