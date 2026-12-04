# Wellcome Collection

Search a museum and library collection on health and human experience: books, manuscripts, artworks and historical images, many free to reuse in lessons.

- **Category:** media
- **Website:** https://developers.wellcomecollection.org/docs/catalogue
- **API:** https://api.wellcomecollection.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search books, manuscripts and artworks

`media.wellcome_collection_museum.search` · `GET /catalogue/v2/works` · passed 3/3 live tests, ~163 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"anatomy"` |
| `pageSize` | yes | integer | `5` |

Example:

```json
{
  "action": "media.wellcome_collection_museum.search",
  "inputs": {
    "query": "anatomy",
    "pageSize": 5
  }
}
```

### Search historical images

`media.wellcome_collection_museum2.search` · `GET /catalogue/v2/images` · passed 3/3 live tests, ~117 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `query` | yes | string | `"skeleton"` |
| `pageSize` | yes | integer | `3` |

Example:

```json
{
  "action": "media.wellcome_collection_museum2.search",
  "inputs": {
    "query": "skeleton",
    "pageSize": 3
  }
}
```

## Site map

Crawled 3 page(s) on https://developers.wellcomecollection.org.

