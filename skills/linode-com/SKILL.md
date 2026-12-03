# Linode

## Introduction The Linode API provides the ability to programmatically manage the full range of Linode products and services. This reference is designed to assist application developers and system administrators. Each endpoint includes descriptions, request syntax, and examples using standard HTTP 

- **Category:** developer
- **Website:** https://linode.com
- **API:** https://api.linode.com/v4
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Managed Database Engines List

`developer.linode_databases.list` · `GET /databases/engines` · passed 3/3 live tests, ~637 ms

Display all available Managed Database engine types and versions. Engine IDs are used when creating new Managed Databases.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | no | integer |  |
| `page_size` | no | integer | `100` |

Example:

```json
{
  "action": "developer.linode_databases.list",
  "inputs": {
    "page_size": 100
  }
}
```

### Managed Database Types List

`developer.linode_databases2.list` · `GET /databases/types` · passed 3/3 live tests, ~815 ms

Display all Managed Database node types. The type and number of nodes determine the resources and price of a Managed Database instance. Each Managed Database can have one node type. In the case of a high availabilty Database, all nodes are provisioned according to the chosen type.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | no | integer |  |
| `page_size` | no | integer | `100` |

Example:

```json
{
  "action": "developer.linode_databases2.list",
  "inputs": {
    "page_size": 100
  }
}
```

### Kernels List

`developer.linode_linode_instances.list` · `GET /linode/kernels` · passed 3/3 live tests, ~162 ms

Lists available Kernels.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | no | integer |  |
| `page_size` | no | integer | `100` |

Example:

```json
{
  "action": "developer.linode_linode_instances.list",
  "inputs": {
    "page_size": 100
  }
}
```

### Types List

`developer.linode_linode_types.list` · `GET /linode/types` · passed 3/3 live tests, ~147 ms

Returns collection of Linode Types, including pricing and specifications for each Type. These are used when [creating](/docs/api/linode-instances/#linode-create) or [resizing](/docs/api/linode-instances/#linode-resize) Linodes.

Example:

```json
{
  "action": "developer.linode_linode_types.list",
  "inputs": {}
}
```

### Longview Subscriptions List

`developer.linode_longview.list` · `GET /longview/subscriptions` · passed 3/3 live tests, ~108 ms

Returns a paginated list of available Longview Subscriptions. This is a public endpoint and requires no authentication.

| Input | Required | Type | Tested with |
|---|---|---|---|
| `page` | no | integer |  |
| `page_size` | no | integer | `100` |

Example:

```json
{
  "action": "developer.linode_longview.list",
  "inputs": {
    "page_size": 100
  }
}
```

### Regions List

`developer.linode_regions.list` · `GET /regions` · passed 3/3 live tests, ~199 ms

Lists the Regions available for Linode services. Not all services are guaranteed to be available in all Regions.

Example:

```json
{
  "action": "developer.linode_regions.list",
  "inputs": {}
}
```

## Site map

Crawled 1 page(s) on https://linode.com.
Forms found: 2 (1 search).

## Not used

- `/account`: requires authentication
- `/account/events`: requires authentication
- `/account/events/{eventId}`: requires authentication
- `/account/invoices`: requires authentication
- `/account/invoices/{invoiceId}`: requires authentication
- `/account/invoices/{invoiceId}/items`: requires authentication
- `/account/logins`: requires authentication
- `/account/logins/{loginId}`: requires authentication
- `/account/maintenance`: requires authentication
- `/account/notifications`: requires authentication
- `/account/oauth-clients`: requires authentication
- `/account/oauth-clients/{clientId}`: requires authentication
- `/account/oauth-clients/{clientId}/thumbnail`: requires credential parameter clientId
- `/account/payment-methods`: requires authentication
- `/account/payment-methods/{paymentMethodId}`: requires authentication
- …and 35 more

