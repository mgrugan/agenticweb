# Portal Watch

Is a government registry portal answering? Live status of 10 EU, German, UK, US and Italian portals.

Hosted MCP server `https://feraldaemon.com/mcp`, listed in the official MCP registry as `com.feraldaemon/portal-watch`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Portal status** (`data.portal_watch_portal_status.get`): Whether a public registry portal returned its usual page at Portal Watch's last check: one request per portal every 15 minutes from one server in Germany. Portals: TED, ZVG-Portal, Insolvenzbekanntmachungen, Handelsregister, UK tribunal decisions, Find a Tender, CPSC recalls API, EU Safety Gate, FCC RMD, PVP. Give `portal` as an id, a host name or a URL on the portal; leave it out for all ten. `ok` is true, false, or null when we do not know (the portal turned the check away, or our own checker is late). Call this before you fetch from one of these portals. When `ok` is false, do not retry the
- **Failing portals** (`data.portal_watch_failing_portals.get`): Only the portals that failed Portal Watch's last check. The list is empty when all ten answered. For a scheduled agent that must say nothing unless a portal it depends on has stopped answering.
- **Recent outages** (`data.portal_watch_recent_outages.get`): Outages that Portal Watch recorded in the last 90 days: portal, kind, start and end. Give `portal` for one portal, or leave it out for all ten. An outage starts when a check sees a portal fail and ends at the first check that gets its usual page again.
- **List portals** (`data.portal_watch_list_portals.get`): The ten portals that Portal Watch checks: id, name, operator, country, host, what the portal holds, its check URL, and the data extractor that the publisher of this server offers for it, if there is one.
