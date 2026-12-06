# Explore Education Statistics (England)

Find official Department for Education statistics for England, such as pupil absence, exam results, school workforce and pupil numbers, and see which data sets, measures and years each one holds.

- **Category:** government
- **Website:** https://api.education.gov.uk/statistics/docs/
- **API:** https://api.education.gov.uk
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-06 by site-agent 0.1.0. No login or API key needed.

## Actions

### Search official education statistics publications

`government.dfe_education_statis_statistics.search` · `GET /statistics/v1/publications` · passed 3/3 live tests, ~158 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `search` | no | string |  |
| `pageSize` | yes | integer | `5` |
| `page` | no | integer |  |

Example:

```json
{
  "action": "government.dfe_education_statis_statistics.search",
  "inputs": {
    "pageSize": 5
  }
}
```

### Get a data set summary: years covered, geographic levels, measures

`government.dfe_education_statis_statistics.get` · `GET /statistics/v1/data-sets/{dataSetId}` · passed 3/3 live tests, ~167 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataSetId` | yes | string | `"019d209c-08dc-74b6-9edb-52d521406fcf"` |

Example:

```json
{
  "action": "government.dfe_education_statis_statistics.get",
  "inputs": {
    "dataSetId": "019d209c-08dc-74b6-9edb-52d521406fcf"
  }
}
```

### List the filters, measures, places and years available in a data set

`government.dfe_education_statis_statistics2.get` · `GET /statistics/v1/data-sets/{dataSetId}/meta` · passed 3/3 live tests, ~154 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataSetId` | yes | string | `"019d209c-08dc-74b6-9edb-52d521406fcf"` |

Example:

```json
{
  "action": "government.dfe_education_statis_statistics2.get",
  "inputs": {
    "dataSetId": "019d209c-08dc-74b6-9edb-52d521406fcf"
  }
}
```

### List the data sets inside a publication

`government.dfe_education_statis_statistics3.get` · `GET /statistics/v1/publications/{publicationId}/data-sets` · passed 3/3 live tests, ~220 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `publicationId` | yes | string | `"cbbd299f-8297-44bc-92ac-558bcf51f8ad"` |
| `pageSize` | yes | integer | `5` |

Example:

```json
{
  "action": "government.dfe_education_statis_statistics3.get",
  "inputs": {
    "publicationId": "cbbd299f-8297-44bc-92ac-558bcf51f8ad",
    "pageSize": 5
  }
}
```

## Site map

Crawled 3 page(s) on https://api.education.gov.uk.
Forms found: 3 (3 search).

