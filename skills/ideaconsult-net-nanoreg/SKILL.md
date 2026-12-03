# eNanoMapper database

AMBIT REST web services [eNanoMapper profile] with free text & faceted search

- **Category:** data
- **Website:** https://phabricator.ideaconsult.net
- **API:** https://api.ideaconsult.net/nanoreg1
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Apache Solr powered search

`data.ideaconsult_nanoreg_search.search` · `GET /select` · passed 3/3 live tests, ~150 ms

GET is simpler to use, but imposes restrictions on the complexity and the lenght of the parameters.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `start` | no | integer |  |
| `rows` | no | integer | `10` |
| `wt` | no | string (json, xml) |  |

Example:

```json
{
  "action": "data.ideaconsult_nanoreg_search.search",
  "inputs": {
    "rows": 10
  }
}
```

### Search endpoint summary

`data.ideaconsult_nanoreg_studies.get` · `GET /enm/{db}/query/study` · passed 3/3 live tests, ~804 ms

Returns endpoint summary

| Input | Required | Type | Tested with |
|---|---|---|---|
| `db` | yes | string (calibrate, enanomapper, enpra, marina, nanogenotox, …) | `"nanoreg1"` |
| `top` | no | string (P-CHEM, ECOTOX, ENV FATE, TOX, EXPOSURE) |  |
| `category` | no | string |  |

Example:

```json
{
  "action": "data.ideaconsult_nanoreg_studies.get",
  "inputs": {
    "db": "nanoreg1"
  }
}
```

### List substances

`data.ideaconsult_nanoreg_substances.search` · `GET /enm/{db}/substance` · passed 3/3 live tests, ~153 ms

Returns a list of substances, according to the search criteria

| Input | Required | Type | Tested with |
|---|---|---|---|
| `db` | yes | string (calibrate, enanomapper, enpra, marina, nanogenotox, …) | `"nanoreg1"` |
| `search` | no | string |  |
| `type` | no | string (substancetype, name, like, regexp, uuif, …) |  |
| `compound_uri` | no | string |  |
| `bundle_uri` | no | string |  |
| `addDummySubstance` | no | boolean |  |
| `studysummary` | no | boolean |  |
| `page` | no | integer |  |
| `pagesize` | no | integer | `10` |

Example:

```json
{
  "action": "data.ideaconsult_nanoreg_substances.search",
  "inputs": {
    "db": "nanoreg1",
    "pagesize": 10
  }
}
```

### Details of multiple studies

`data.ideaconsult_nanoreg_studies.search` · `GET /enm/{db}/investigation` · passed 3/3 live tests, ~189 ms

Multiple studies in tabular form

| Input | Required | Type | Tested with |
|---|---|---|---|
| `db` | yes | string (calibrate, enanomapper, enpra, marina, nanogenotox, …) | `"nanoreg1"` |
| `type` | yes | string (byinvestigation, byassay, bysubstance, byprovider, bycitation, …) | `"bystudytype"` |
| `search` | yes | string | `"PC_GRANULOMETRY_SECTION"` |
| `inchikey` | no | string |  |
| `id` | no | string |  |
| `page` | no | integer |  |
| `pagesize` | no | integer | `10` |

Example:

```json
{
  "action": "data.ideaconsult_nanoreg_studies.search",
  "inputs": {
    "db": "nanoreg1",
    "type": "bystudytype",
    "search": "PC_GRANULOMETRY_SECTION",
    "pagesize": 10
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
- `/enm/{db}/query/similarity`: failed live test: HTTP 400
- `/enm/{db}/query/smarts`: failed live test: HTTP 400

