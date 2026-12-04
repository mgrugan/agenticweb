# data.ny.gov

Open data published by data.ny.gov: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.ny.gov
- **API:** https://data.ny.gov
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-04 by site-agent 0.1.0. No login or API key needed.

## Actions

### Lottery Cash 4 Life Winning Numbers: 2014 - 2026 (Retired Game)

`government.data_ny_data_top1.get` · `GET /resource/kwxv-fwze.json` · passed 3/3 live tests, ~234 ms

Go to http://on.ny.gov/1xRIvPz on the New York Lottery website for past Cash 4 Life results and payouts.

Example:

```json
{
  "action": "government.data_ny_data_top1.get",
  "inputs": {}
}
```

### Lottery Daily Numbers/Win-4 Winning Numbers: Beginning 1980

`government.data_ny_data_top2.get` · `GET /resource/hsys-3def.json` · passed 3/3 live tests, ~332 ms

Go to http://on.ny.gov/1Cx6zvs or http://on.ny.gov/1KYjE6X on the New York Lottery website for past Daily Numbers/Win-4 results and payouts.

Example:

```json
{
  "action": "government.data_ny_data_top2.get",
  "inputs": {}
}
```

### Horse Racing Rulings: Beginning 1985

`government.data_ny_data_top3.get` · `GET /resource/igam-2tkj.json` · passed 3/3 live tests, ~1517 ms

The Horse Racing Rulings report lists any fines and suspensions issued by the New York State Gaming Commission’s Division of Horse Racing and Pari-Mutuel Wagering.

Example:

```json
{
  "action": "government.data_ny_data_top3.get",
  "inputs": {}
}
```

### Equine Death and Breakdown

`government.data_ny_data_top4.get` · `GET /resource/q6ts-kwhk.json` · passed 3/3 live tests, ~1309 ms

The Equine Death and Breakdown report lists horses that have broken down, been injured, or have died at New York State race tracks.

Example:

```json
{
  "action": "government.data_ny_data_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.ny.gov

`government.data_ny_data_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~92 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.ny.gov"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_ny_data_datasets.search",
  "inputs": {
    "domains": "data.ny.gov",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.ny.gov

`government.data_ny_data_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~222 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"kwxv-fwze"` |

Example:

```json
{
  "action": "government.data_ny_data_rows.get",
  "inputs": {
    "dataset_id": "kwxv-fwze"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.ny.gov.
Forms found: 2 (2 search).
OpenSearch: https://data.ny.gov/opensearch.xml

