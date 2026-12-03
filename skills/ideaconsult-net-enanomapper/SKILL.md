# eNanoMapper database

AMBIT REST web services [eNanoMapper profile] with free text & faceted search

- **Category:** data
- **Website:** https://phabricator.ideaconsult.net
- **API:** https://api.ideaconsult.net/enanomapper
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Apache Solr powered search

`data.ideaconsult_enanomap_search.search` · `GET /select` · passed 3/3 live tests, ~422 ms

GET is simpler to use, but imposes restrictions on the complexity and the lenght of the parameters.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `fq` | no | string |  |
| `fl` | no | string |  |
| `start` | no | integer |  |
| `rows` | no | integer | `10` |
| `wt` | no | string (json, xml, csv) |  |

Example:

```json
{
  "action": "data.ideaconsult_enanomap_search.search",
  "inputs": {
    "rows": 10
  }
}
```

## Site map

Crawled 3 page(s) on https://phabricator.ideaconsult.net.
Forms found: 7 (0 search).

## Not used

- `/enm/{db}/query/compound/{term}/{representation}`: needs too many specific identifiers
- `/enm/{db}/substance/{uuid}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/enm/{db}/substance/{uuid}/composition`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/enm/{db}/substance/{uuid}/structures`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/enm/{db}/substance/{uuid}/study`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/enm/{db}/substance/{uuid}/studySummary`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/enm/{db}/query/similarity`: failed live test: HTTP 403
- `/enm/{db}/query/smarts`: failed live test: HTTP 403
- `/enm/{db}/query/study`: failed live test: HTTP 403
- `/enm/{db}/substance`: failed live test: HTTP 403
- `/enm/{db}/investigation`: failed live test: HTTP 403

