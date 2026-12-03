# Swagger Generator

This is an online swagger codegen server. You can find out more at https://github.com/swagger-api/swagger-codegen or on [irc.freenode.net, #swagger](http://swagger.io/irc/).

- **Category:** developer
- **Website:** https://swagger.io
- **API:** https://generator.swagger.io/api
- **robots.txt:** no robots.txt (allowed)
- **Learned:** 2026-12-03 by site-agent 0.1.0. No login or API key needed.

## Actions

### Gets languages supported by the client generator

`developer.swagger_generator_clients.list` · `GET /gen/clients` · passed 3/3 live tests, ~34 ms

Example:

```json
{
  "action": "developer.swagger_generator_clients.list",
  "inputs": {}
}
```

### Gets languages supported by the server generator

`developer.swagger_generator_servers.list` · `GET /gen/servers` · passed 3/3 live tests, ~36 ms

Example:

```json
{
  "action": "developer.swagger_generator_servers.list",
  "inputs": {}
}
```

### Returns options for a client library

`developer.swagger_generator_clients.get` · `GET /gen/clients/{language}` · passed 3/3 live tests, ~476 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `language` | yes | string (ada, akka-scala, android, apex, bash, …) | `"ada"` |

Example:

```json
{
  "action": "developer.swagger_generator_clients.get",
  "inputs": {
    "language": "ada"
  }
}
```

### Returns options for a server framework

`developer.swagger_generator_servers.get` · `GET /gen/servers/{framework}` · passed 3/3 live tests, ~37 ms

| Input | Required | Type | Tested with |
|---|---|---|---|
| `framework` | yes | string (ada-server, aspnetcore, erlang-server, finch, go-server, …) | `"ada-server"` |

Example:

```json
{
  "action": "developer.swagger_generator_servers.get",
  "inputs": {
    "framework": "ada-server"
  }
}
```

## Site map

Crawled 3 page(s) on https://swagger.io.

## Not used

- `/gen/download/{fileId}`: needs inputs we can't fill without guessing (e.g. a record ID)

