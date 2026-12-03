# Bills

API to get and search for information regarding Bills, their stages, associated amendments and publications.

- **Category:** data
- **Website:** https://www.parliament.uk
- **API:** https://bills-api.parliament.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Returns a list of Bill types

`data.parliament_bills_billtypes.list` · `GET /api/v1/BillTypes` · passed 3/3 live tests, ~94 ms

Returns a list of Bill types.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `Category` | no | string (Public, Private, Hybrid) |  |
| `Skip` | no | integer |  |
| `Take` | no | integer |  |

Example:

```json
{
  "action": "data.parliament_bills_billtypes.list",
  "inputs": {}
}
```

### Returns a list of Bills

`data.parliament_bills_bills.list` · `GET /api/v1/Bills` · passed 3/3 live tests, ~699 ms

Returns a list of Bills.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `SearchTerm` | no | string |  |
| `Session` | no | integer |  |
| `CurrentHouse` | no | string (All, Commons, Lords, Unassigned) |  |
| `OriginatingHouse` | no | string (All, Commons, Lords) |  |
| `MemberId` | no | integer |  |
| `DepartmentId` | no | integer |  |
| `BillStage` | no | array |  |
| `BillStagesExcluded` | no | array |  |
| `IsDefeated` | no | boolean |  |
| `IsWithdrawn` | no | boolean |  |
| `BillType` | no | array |  |
| `SortOrder` | no | string (TitleAscending, TitleDescending, DateUpdatedAscending, DateUpdatedDescending) |  |
| `BillIds` | no | array |  |
| `Skip` | no | integer |  |
| `Take` | no | integer |  |

Example:

```json
{
  "action": "data.parliament_bills_bills.list",
  "inputs": {}
}
```

### Returns a list of publication types

`data.parliament_bills_publicationtypes.list` · `GET /api/v1/PublicationTypes` · passed 3/3 live tests, ~89 ms

Returns a list of publication types.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `Skip` | no | integer |  |
| `Take` | no | integer |  |

Example:

```json
{
  "action": "data.parliament_bills_publicationtypes.list",
  "inputs": {}
}
```

### Returns a list of Sittings

`data.parliament_bills_sittings.list` · `GET /api/v1/Sittings` · passed 3/3 live tests, ~422 ms

Returns a list of Sittings.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `House` | no | string (All, Commons, Lords, Unassigned) |  |
| `DateFrom` | no | string |  |
| `DateTo` | no | string |  |
| `Skip` | no | integer |  |
| `Take` | no | integer |  |

Example:

```json
{
  "action": "data.parliament_bills_sittings.list",
  "inputs": {}
}
```

### Returns a list of Bill stages

`data.parliament_bills_stages.list` · `GET /api/v1/Stages` · passed 3/3 live tests, ~89 ms

Returns a list of Bill stages.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `Skip` | no | integer |  |
| `Take` | no | integer |  |

Example:

```json
{
  "action": "data.parliament_bills_stages.list",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://www.parliament.uk.

## Not used

- `/api/v1/Bills/{billId}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/v1/Bills/{billId}/NewsArticles`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/v1/Bills/{billId}/Publications`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/v1/Bills/{billId}/Stages`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/v1/Bills/{billId}/Stages/{billStageId}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/v1/Bills/{billId}/Stages/{billStageId}/Amendments`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/v1/Bills/{billId}/Stages/{billStageId}/Amendments/{amendmentId}`: needs too many specific identifiers
- `/api/v1/Bills/{billId}/Stages/{stageId}/Publications`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/v1/Publications/{publicationId}/Documents/{documentId}`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/v1/Publications/{publicationId}/Documents/{documentId}/Download`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/v1/Rss/Bills/{id}.rss`: needs inputs we can't fill without guessing (e.g. a record ID)
- `/api/v1/Rss/allbills.rss`: failed live test: not JSON
- `/api/v1/Rss/privatebills.rss`: failed live test: not JSON
- `/api/v1/Rss/publicbills.rss`: failed live test: not JSON

