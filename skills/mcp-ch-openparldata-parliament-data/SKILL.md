# OpenParlData.ch – Swiss Parliamentary Data

Swiss parliaments: affairs, votes, speeches, documents. Federal, cantonal, municipal. Read-only.

Hosted MCP server `https://api.openparldata.ch/mcp`, listed in the official MCP registry as `ch.openparldata/parliament-data`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Describe Endpoint** (`data.parliament_data_describe_endpoint.get`): List the available data types, or describe the fields, filters, relations and groups of one data type. Call this before using names you are not sure about.
- **Query** (`data.parliament_data_query.search`): List, filter or search records of any data type: affairs, persons, votings, meetings, docs, speeches and so on. Returns 25 records by default and at most 100; "total" is the full count and "next_offset" continues the list. Long texts are shortened, use get for the full text.
