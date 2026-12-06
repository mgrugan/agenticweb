# Field-Viewer

Open IFC models and drawings in the workshop and on site. Create projects and publish versions.

Hosted MCP server `https://api.field-viewer.com/mcp`, listed in the official MCP registry as `com.field-viewer/field-viewer`. Screened 2026-12-06: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Get the API service status** (`tools.field_viewer_fv_get_service_status.get`): Reports whether the Field-Viewer API is reachable and which build is serving traffic. Use it as a first, unauthenticated call to confirm the API is up, or to read the current buildId for support and debugging. Do not use it to check a specific resource's health or as a substitute for authentication. Takes no arguments. Returns status (always "ok" when this call succeeds), buildId (the deployed build identifier) and reportedAt (RFC 3339 UTC timestamp of this check). Read-only, no side effects; callable by anyone without credentials (capability: public). Also callable by an anonymous try-it sess
- **List Field-Viewer's plans** (`tools.field_viewer_fv_list_plans.get`): Lists Field-Viewer's plans (free, team, enterprise) with their limits, features and the Team price (EUR cents, excl. VAT, monthly and yearly), the Team trial length (trial.days, no card) and grace days after a failed payment (graceDays): what each plan allows and costs, whether it takes DXF/DWG drawings (features.cadDrawings) and how long its content is kept (limits.retentionDays, null: no expiry), and so what an upgrade adds when a limit is reached (entitlement.limit_reached) or a feature is not included (entitlement.feature_unavailable). With organizationId (owner/admin): that organisation's
- **List Field-Viewer's sample models** (`tools.field_viewer_fv_list_samples.get`): Lists Field-Viewer's sample models (slug, name, audience line, card image) that getSampleScene opens. Public, no side effects.
