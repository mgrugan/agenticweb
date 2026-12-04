# PrepPort Global China Sourcing & Fulfillment Planner

Plan China sourcing, inspection, FBA prep, storage and Shopify fulfillment. Check starting costs.

Hosted MCP server `https://prepportglobal.com/mcp`, listed in the official MCP registry as `com.prepportglobal/service-planner`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Compare PrepPort services** (`tools.service_planner_list_prepport_services.get`): Compare China sourcing, product inspection, Amazon FBA prep, storage and Shopify fulfillment. Select a service for its starting price, conditions and quote link. The sourcing result also includes a one-sample purchase and warehouse measurement route that does not require a supplier-site visit when the sample can be dispatched to PrepPort. The FBA prep and fulfillment results also explain splitting one SKU between Amazon and Shopify, current order import options and a two-channel quote. The inspection result includes a public sample report page and direct PDF. The storage result includes a mixe
- **Estimate a base service cost** (`tools.service_planner_estimate_prepport_base_cost.get`): Get a USD base estimate or published rate and free quote link. FBA prep labels cost extra. Sourcing and factory inspections need quotes. For pick-pack use orders and orderItems. Extra picks are quoted separately. For tracked shipping use parcel. Yanwen rates include standard handling.
- **Plan a first PrepPort job** (`tools.service_planner_plan_prepport_first_job.get`): Plan a first job and get a free editable quote form. For sample measurement and photos, choose inspection if the supplier sends the item, or sourcing if PrepPort must buy it. For supplier consolidation and freight comparisons choose storage. Include report deadlines and handoff needs. The buyer submits the form.
