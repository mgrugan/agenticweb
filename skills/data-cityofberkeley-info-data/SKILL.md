# data.cityofberkeley.info

Open data published by data.cityofberkeley.info: search its datasets and read their rows.

- **Category:** government
- **Website:** https://data.cityofberkeley.info
- **API:** https://data.cityofberkeley.info
- **robots.txt:** 54 rules apply, crawl delay 1s
- **Learned:** 2026-12-28 by site-agent 0.1.0. No login or API key needed.

## Actions

### Business Licenses

`government.data_cityofberkeley_top1.get` · `GET /resource/rwnf-bu3w.json` · passed 3/3 live tests, ~1093 ms

Registered businesses in the City of Berkeley with business license records

Example:

```json
{
  "action": "government.data_cityofberkeley_top1.get",
  "inputs": {}
}
```

### Taxable Square Footage

`government.data_cityofberkeley_top2.get` · `GET /resource/9a47-nj4i.json` · passed 3/3 live tests, ~588 ms

This dataset of taxable square footage per property is used to calculate special assessments approved by Berkeley voters in ballot measures. Alameda County’s property tax bills include taxes, fixed charges, and special assessments from many agencies, including the City of Berkeley. Most voter-approved City of Berkeley special assessments and taxes are based on taxable square f…

Example:

```json
{
  "action": "government.data_cityofberkeley_top2.get",
  "inputs": {}
}
```

### BESO Building Energy Data and Compliance Status - 15,000 sqft and greater

`government.data_cityofberkeley_top3.get` · `GET /resource/5vy5-rwja.json` · passed 3/3 live tests, ~907 ms

This dataset contains the compliance status and reported energy metrics of medium and large buildings (greater than 15,000 square feet) subject to BESO's energy benchmarking and assessment requirement. If the status for your property is incorrect, email BESO@BerkeleyCA.gov. For more information about the requirements for medium and large buildings, please visit: www.berkeleyca…

Example:

```json
{
  "action": "government.data_cityofberkeley_top3.get",
  "inputs": {}
}
```

### Census Data 2000 And 2010

`government.data_cityofberkeley_top4.get` · `GET /resource/bnkq-f2ge.json` · passed 3/3 live tests, ~1410 ms

2000 and 2010 US Census Bureau data for Berkeley as featured on the Bay Area Census website, http://www.bayareacensus.ca.gov/cities/Berkeley.htm .

Example:

```json
{
  "action": "government.data_cityofberkeley_top4.get",
  "inputs": {}
}
```

### Search the datasets published on data.cityofberkeley.info

`government.data_cityofberkeley_datasets.search` · `GET /api/catalog/v1` · passed 3/3 live tests, ~77 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `q` | no | string |  |
| `domains` | yes | string | `"data.cityofberkeley.info"` |
| `only` | no | string |  |
| `limit` | no | integer | `10` |

Example:

```json
{
  "action": "government.data_cityofberkeley_datasets.search",
  "inputs": {
    "domains": "data.cityofberkeley.info",
    "limit": 10
  }
}
```

### Get rows from any dataset on data.cityofberkeley.info

`government.data_cityofberkeley_rows.get` · `GET /resource/{dataset_id}.json` · passed 3/3 live tests, ~454 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `dataset_id` | yes | string | `"rwnf-bu3w"` |

Example:

```json
{
  "action": "government.data_cityofberkeley_rows.get",
  "inputs": {
    "dataset_id": "rwnf-bu3w"
  }
}
```

## Site map

Crawled 1 page(s) on https://data.cityofberkeley.info.
Forms found: 3 (3 search).
OpenSearch: https://data.cityofberkeley.info/opensearch.xml

