# sharefulton.fultoncountyga.gov

Open data published by sharefulton.fultoncountyga.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://sharefulton.fultoncountyga.gov
- **API:** https://sharefulton.fultoncountyga.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-15 by site-agent 0.1.0. No login or API key needed.

## Actions

### Fulton County Jail Bookings (Public)

`government.sharefulton_fultonco_top1.get` · `GET /resource/ey9v-j62i.json` · passed 3/3 live tests, ~605 ms

This dataset consists of a record for each booking into one of the Fulton County detention facilities since January 2014. Each record includes the date and time of the booking; the facility at which the person was booked; and the law enforcement agency that delivered the person. If the person was released, also included is the release date and time and the reason for release.

Example:

```json
{
  "action": "government.sharefulton_fultonco_top1.get",
  "inputs": {}
}
```

### Superior Court: Current Pending Cases

`government.sharefulton_fultonco_top2.get` · `GET /resource/u8gi-zru8.json` · passed 3/3 live tests, ~1257 ms

This dataset contains all currently pending Superior Court cases. This includes all criminal complex, criminal non-complex, family, civil, and business cases. This data is extracted daily from the Odyssey system, and also updated here daily.

Example:

```json
{
  "action": "government.sharefulton_fultonco_top2.get",
  "inputs": {}
}
```

### FCSO App: Current Jail Inmates List

`government.sharefulton_fultonco_top3.get` · `GET /resource/3vfv-9mmr.json` · passed 3/3 live tests, ~371 ms

A list of all inmates in jail as of roughly 7:30pm on the evening of the previous day.

Example:

```json
{
  "action": "government.sharefulton_fultonco_top3.get",
  "inputs": {}
}
```

### Atlanta Police Zones_data

`government.sharefulton_fultonco_top4.get` · `GET /resource/7sxd-ushh.json` · passed 3/3 live tests, ~1108 ms

Example:

```json
{
  "action": "government.sharefulton_fultonco_top4.get",
  "inputs": {}
}
```

### Search the datasets published on sharefulton.fultoncountyga.gov

`government.sharefulton_fultonco_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~76 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"sharefulton.fultoncountyga.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.sharefulton_fultonco_datasets.search",
  "inputs": {
    "domains": "sharefulton.fultoncountyga.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on sharefulton.fultoncountyga.gov

`government.sharefulton_fultonco_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~898 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"ey9v-j62i"` |

Example:

```json
{
  "action": "government.sharefulton_fultonco_rows.get",
  "inputs": {
    "dataset_id": "ey9v-j62i"
  }
}
```

## Site map

Crawled 1 page(s) on https://sharefulton.fultoncountyga.gov.
Forms found: 2 (2 search).

