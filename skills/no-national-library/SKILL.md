# National Library of Norway Catalogue

Search millions of digitised books, newspapers, photographs and maps in the National Library of Norway.

- **Category:** education
- **Website:** https://api.nb.no/catalog/v1/
- **API:** https://api.nb.no
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the library's items by keyword

`education.no_national_library_library.search` · `GET /catalog/v1/items` · passed 3/3 live tests, ~322 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"ibsen"` |
| `size` | yes | integer | `5` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "education.no_national_library_library.search",
  "inputs": {
    "q": "ibsen",
    "size": 5
  }
}
```

## Site map

Crawled 1 page(s) on https://api.nb.no.

