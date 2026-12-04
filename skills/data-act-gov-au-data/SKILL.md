# data.act.gov.au

Open data published by data.act.gov.au: search its datasets and read their rows.

- **Category:** government
- **Website:** https://www.data.act.gov.au
- **API:** https://www.data.act.gov.au
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Traffic speed camera locations

`government.data_act_au_data_top1.get` · `GET /resource/426s-vdu4.json` · passed 3/3 live tests, ~325 ms

This dataset provides the locations of all traffic enforcement cameras in the ACT, including locations that have been decommissioned. Location types include fixed speed cameras, red light cameras, point-to-point cameras, and mobile speed camera sites. Usage: "Camera Location Code" can be used to link with the "Traffic and Camera Offences and Fines" dataset. Note: Some data cle…

Example:

```json
{
  "action": "government.data_act_au_data_top1.get",
  "inputs": {}
}
```

### Canberra Memorial Parks

`government.data_act_au_data_top2.get` · `GET /resource/fpmx-xbzt.json` · passed 3/3 live tests, ~565 ms

The dataset includes the name and surname of deceased persons who are buried, interred or memorialised at Canberra Memorial Parks. The data also includes date of death, burial / interment (if applicable) and grave location. This data relates only to public cemeteries operated by Canberra Memorial Parks. It does not contain any data from privately operated cemeteries in the ACT…

Example:

```json
{
  "action": "government.data_act_au_data_top2.get",
  "inputs": {}
}
```

### Air Quality Monitoring Data

`government.data_act_au_data_top3.get` · `GET /resource/94a5-zqnn.json` · passed 3/3 live tests, ~768 ms

Ambient air quality monitoring is undertaken in the ACT to both support both the National Environment Protection Measures and an Air Quality Index (AQI) to better communicate the ambient air quality to the ACT Community. Unverified data in this dataset. The data displayed may have undergone no or only preliminary quality assurance checks. These data may require modification as…

Example:

```json
{
  "action": "government.data_act_au_data_top3.get",
  "inputs": {}
}
```

### ACT Suburb Next Garbage, Recycling and Green Waste Collection Dates

`government.data_act_au_data_top4.get` · `GET /resource/jzzy-44un.json` · passed 3/3 live tests, ~203 ms

Displays dates for ACT garbage and recycling collection by suburb, along with the collection week for each suburb. Missed collections can be reported through the Access Canberra Website here: https://www.accesscanberra.act.gov.au/app/answers/detail/a_id/37/~/recycling-and-waste-collection-problems

Example:

```json
{
  "action": "government.data_act_au_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.act.gov.au

`government.data_act_au_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~109 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"www.data.act.gov.au"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_act_au_data_datasets.search",
  "inputs": {
    "domains": "www.data.act.gov.au",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.act.gov.au

`government.data_act_au_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~646 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"426s-vdu4"` |

Example:

```json
{
  "action": "government.data_act_au_data_rows.get",
  "inputs": {
    "dataset_id": "426s-vdu4"
  }
}
```

## Site map

Crawled 1 page(s) on https://www.data.act.gov.au.
Forms found: 2 (2 search).
OpenSearch: https://www.data.act.gov.au/opensearch.xml

