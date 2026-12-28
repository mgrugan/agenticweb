# Cloud Cost Tools

Compare cloud prices for servers, storage, data out, databases, Kubernetes, GPUs and CDNs.

Hosted MCP server `https://cloudcosttools.com/mcp`, listed in the official MCP registry as `com.cloudcosttools/cloudcosttools`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Whole cloud bill** (`data.cloudcosttools_whole_cloud_bill.get`): Add up a whole monthly bill at 12 clouds for the same setup: servers, disks, object storage, data out, a load balancer and a Postgres database. Use it first when someone describes what they run or asks which cloud is cheapest overall. List prices in U.S. dollars, with sources and dates.
- **Compare servers** (`data.cloudcosttools_compare_servers.get`): Find the cheapest server (virtual machine) at each of 12 clouds with at least the vCPUs and memory asked for, on demand, spot or with a commitment. List prices in U.S. dollars, with sources and dates.
- **Compare object storage** (`data.cloudcosttools_compare_object_storage.get`): Compare a month of object storage such as S3, R2, B2 and Azure Blob, with downloads and requests counted. List prices in U.S. dollars, with sources and dates.
- **Compare data out** (`data.cloudcosttools_compare_data_out.get`): Compare what clouds charge to send data out to the internet (egress or bandwidth) in a month. List prices in U.S. dollars, with sources and dates.
- **Compare functions** (`data.cloudcosttools_compare_functions.get`): Compare a month of serverless functions: AWS Lambda, Cloudflare Workers, Google Cloud Run functions, Azure Functions and others. List prices in U.S. dollars, with sources and dates.
- **Compare managed Postgres** (`data.cloudcosttools_compare_postgres.get`): Compare a month of managed PostgreSQL: Amazon RDS, Azure, Cloud SQL, Neon, Supabase and others, with or without a standby server. List prices in U.S. dollars, with sources and dates.
