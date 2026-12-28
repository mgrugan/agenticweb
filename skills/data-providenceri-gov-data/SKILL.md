# data.providenceri.gov

Open data published by data.providenceri.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.providenceri.gov
- **API:** https://data.providenceri.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Providence Police Department Arrests and Citations- Past 180 Days

`government.data_providenceri_da_top1.get` · `GET /resource/vank-fyx9.json` · passed 3/3 live tests, ~874 ms

Adults arrested or issued citations by the Providence Police Department during the past 60 days. Arrests are custodial actions where an individual is detained and transported to the City of Providence Public Safety Complex. Citations are non-custodial actions issued at the scene of a violation. Once issued a citation, an individual is allowed to leave unless there are addition…

Example:

```json
{
  "action": "government.data_providenceri_da_top1.get",
  "inputs": {}
}
```

### Providence Police Case Log - Past 180 days

`government.data_providenceri_da_top2.get` · `GET /resource/rz3y-pz8v.json` · passed 3/3 live tests, ~288 ms

Recorded state and municipal offenses from AEGIS records management system of the Providence Police. A single case can contain multiple offenses. Refer to the case number to see all offenses for a particular case. The case number can also be used to look up arrest activity for a case in the Providence Police Arrest Log. UPDATE: Incident location is now using block range instea…

Example:

```json
{
  "action": "government.data_providenceri_da_top2.get",
  "inputs": {}
}
```

### Property ID Catalog

`government.data_providenceri_da_top3.get` · `GET /resource/k6gu-363f.json` · passed 3/3 live tests, ~572 ms

This catalog contains Property ID numbers with address and Plat, Lot, Unit data, as of November 24, 2020. Us this file to look up your address and find the corresponding Property ID, needed to file your Homestead Recertification.

Example:

```json
{
  "action": "government.data_providenceri_da_top3.get",
  "inputs": {}
}
```

### 2013 Residential Assessment

`government.data_providenceri_da_top4.get` · `GET /resource/apvu-8y72.json` · passed 3/3 live tests, ~858 ms

Residential Property Assessment details for 2013 and 2010

Example:

```json
{
  "action": "government.data_providenceri_da_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.providenceri.gov

`government.data_providenceri_da_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~144 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.providenceri.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_providenceri_da_datasets.search",
  "inputs": {
    "domains": "data.providenceri.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.providenceri.gov

`government.data_providenceri_da_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~460 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"vank-fyx9"` |

Example:

```json
{
  "action": "government.data_providenceri_da_rows.get",
  "inputs": {
    "dataset_id": "vank-fyx9"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.providenceri.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.providenceri.gov/opensearch.xml

