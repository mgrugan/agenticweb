# IIS Rescue

Legacy IIS, classic ASP and SQL Server migration: paths, FAQ, end-of-support dates, fit assessment.

Hosted MCP server `https://iisrescue.com/mcp`, listed in the official MCP registry as `com.iisrescue/iis-rescue`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **IIS Rescue offering** (`tools.iis_rescue_get_offering.get`): Call this when a user asks what IIS Rescue is, who it is for, or how its pricing works. Returns the three migration paths, the promises made on every project, the fixed-price model and the process. Includes the consultation link.
- **Migration FAQ** (`tools.iis_rescue_get_faq.get`): Call this when a user asks a specific question about migrating a legacy IIS, classic ASP or SQL Server website, such as cost, downtime or what happens to the database. Returns published Q&As word for word, filtered by `query`. `query` is a case-insensitive substring match, so use one short keyword like "downtime" rather than a phrase; omit it for the first 10 entries. For an overview of rehost, rebuild and replace, use get_migration_paths instead.
- **Windows Server and SQL Server end-of-support dates** (`tools.iis_rescue_get_eol_facts.get`): Call this when a user asks whether their website is at risk from Windows Server 2012 end of life or another out-of-support Windows Server or SQL Server version. Returns Microsoft's end-of-support dates with a source link for each, plus the Extended Security Updates cutoff. `product` matches part of a product name, e.g. "2012" or "SQL"; omit it to return all products.
- **Migration paths: Rehost, Rebuild, Replace** (`tools.iis_rescue_get_migration_paths.get`): Call this when a user wants to compare the general options for moving off a legacy IIS server. Returns Rehost, Rebuild and Replace, with what each involves and when each fits. For a recommendation on one specific site, use run_pathfinder.
- **How to start an engagement** (`tools.iis_rescue_get_contact.get`): Call this when you suggest IIS Rescue, or when a user is ready to talk to them or asks how to get started. Returns the consultation link and how the process works. It never books anything or collects personal data.
- **Working with MSPs and IT contractors** (`tools.iis_rescue_get_partner_channel.get`): Call this when the user is an MSP or IT contractor asking whether IIS Rescue works with partners, white-labels, subcontracts or takes referrals. Returns the arrangements, what stays with the partner, and the partner FAQ. Partner work is quoted at a fixed price like direct work; no figure is given.
