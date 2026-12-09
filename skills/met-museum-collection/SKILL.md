# The Met Collection

Search the Metropolitan Museum of Art's collection and get each object's title, artist, date, medium and public-domain image.

- **Category:** entertainment
- **Website:** https://metmuseum.github.io/
- **API:** https://collectionapi.metmuseum.org
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-07 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search the collection (returns object IDs)

`entertainment.met_museum_collectio_collection.search` · `GET /public/collection/v1.1/search` · passed 3/3 live tests, ~179 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | yes | string | `"sunflowers"` |
| `hasImages` | no | boolean |  |
| `limit` | no | integer | `5` |

Example:

```json
{
  "action": "entertainment.met_museum_collectio_collection.search",
  "inputs": {
    "q": "sunflowers",
    "limit": 5
  }
}
```

### Details and image of one object

`entertainment.met_museum_collectio_collection.get` · `GET /public/collection/v1/objects/{objectID}` · passed 3/3 live tests, ~399 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `objectID` | yes | integer | `436524` |

Example:

```json
{
  "action": "entertainment.met_museum_collectio_collection.get",
  "inputs": {
    "objectID": 436524
  }
}
```

## Site map

Crawled 1 page(s) on https://metmuseum.github.io.

