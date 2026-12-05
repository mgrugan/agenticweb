import { p } from "./curated-p.js";
import type { CuratedSite } from "./curated.js";

/**
 * Second consulting pass, centred on the United States by industry: healthcare (CMS, Medicaid, NLM, CDC, NCI, HHS),
 * energy (ERCOT, MISO, DOE), housing and property (HUD, county and city records), transport and logistics (FAA, FMCSA,
 * NOAA ports, Army Corps, CBP, transit agencies), agriculture (USDA, drought, climate stations), environment (USGS, NOAA,
 * NIFC, FEMA), telecoms (ARIN, PeeringDB), government and law (DOJ, GovInfo, Supreme Court, state legislatures, city
 * councils), science (NASA, NIST, OSTI) and state geodata portals. It also keeps verified non-US sources for procurement,
 * parliaments, political finance, power and fuel prices. Each operation was checked by hand (robots.txt, HTTP 200, JSON).
 */
export const CONSULTING_2: CuratedSite[] = [
  {
    slug: "us-cms-data",
    name: "CMS Data (Medicare data and Provider Data Catalog)",
    description: "Pull rows from Centers for Medicare & Medicaid Services datasets: Medicare enrolment and provider files, plus the Provider Data Catalog behind Care Compare (hospitals, clinicians, nursing homes).",
    category: "health",
    homepage: "https://data.cms.gov/",
    baseUrl: "https://data.cms.gov",
    ops: [
      {
        path: "/data-api/v1/dataset/{datasetId}/data",
        operationId: "getDatasetRows",
        summary: "Get rows from a data.cms.gov dataset, optionally filtered by keyword",
        tags: ["medicare", "datasets"],
        params: [
          p("datasetId", "string", "9552739e-3d05-4c1b-8eff-ecabf391e2e5", { in: "path", description: "Dataset UUID from data.cms.gov" }),
          p("size", "integer", 3, { required: true, description: "Rows to return" }),
          p("keyword", "string", "cardiology", { description: "Free-text filter across all columns" }),
          p("offset", "integer", 0, { description: "Rows to skip" }),
        ],
      },
      {
        path: "/provider-data/api/1/datastore/query/{datasetId}/0",
        operationId: "queryProviderData",
        summary: "Get rows from a Provider Data Catalog dataset (e.g. xubh-q36u = Hospital General Information)",
        tags: ["providers", "hospitals"],
        params: [
          p("datasetId", "string", "xubh-q36u", { in: "path", description: "Provider Data Catalog dataset id, e.g. xubh-q36u (hospitals) or mj5m-pzi6 (clinicians)" }),
          p("limit", "integer", 3, { required: true, description: "Rows to return" }),
          p("offset", "integer", 0, { description: "Rows to skip" }),
        ],
      },
      {
        path: "/provider-data/api/1/metastore/schemas/dataset/items/{datasetId}",
        operationId: "getProviderDataset",
        summary: "Get a Provider Data Catalog dataset's title, description, update date and download links",
        tags: ["providers", "catalog"],
        params: [
          p("datasetId", "string", "xubh-q36u", { in: "path", description: "Provider Data Catalog dataset id" }),
        ],
      },
    ],
  },
  {
    slug: "us-medicaid-data",
    name: "Medicaid.gov Open Data",
    description: "Search Medicaid and CHIP datasets (enrolment, drug utilisation, drug pricing, managed care) and pull rows from them.",
    category: "health",
    homepage: "https://data.medicaid.gov/",
    baseUrl: "https://data.medicaid.gov",
    ops: [
      {
        path: "/api/1/search",
        operationId: "searchDatasets",
        summary: "Search Medicaid and CHIP datasets by keyword",
        tags: ["medicaid", "catalog"],
        params: [
          p("fulltext", "string", "enrollment", { required: true, description: "Search words" }),
        ],
      },
      {
        path: "/api/1/datastore/query/{datasetId}/0",
        operationId: "queryDataset",
        summary: "Get rows from a Medicaid dataset (example: State Drug Utilization Data)",
        tags: ["medicaid", "datasets"],
        params: [
          p("datasetId", "string", "d890d3a9-6b00-43fd-8b31-fcba4c8e2909", { in: "path", description: "Dataset id from searchDatasets" }),
          p("limit", "integer", 3, { required: true, description: "Rows to return" }),
          p("offset", "integer", 0, { description: "Rows to skip" }),
        ],
      },
    ],
  },
  {
    slug: "us-cms-open-payments",
    name: "CMS Open Payments",
    description: "Find the Open Payments datasets that record payments from drug and medical-device companies to US doctors and teaching hospitals.",
    category: "health",
    homepage: "https://openpaymentsdata.cms.gov/",
    baseUrl: "https://openpaymentsdata.cms.gov",
    ops: [
      {
        path: "/api/1/search",
        operationId: "searchDatasets",
        summary: "Search Open Payments datasets by keyword",
        tags: ["open-payments", "catalog"],
        params: [
          p("fulltext", "string", "general", { required: true, description: "Search words, e.g. general, research, ownership" }),
        ],
      },
      {
        path: "/api/1/metastore/schemas/dataset/items/{datasetId}",
        operationId: "getDataset",
        summary: "Get one Open Payments dataset's description and download links",
        tags: ["open-payments"],
        params: [
          p("datasetId", "string", "0380bbeb-aea1-58b6-b708-829f92a48202", { in: "path", description: "Dataset id from searchDatasets" }),
        ],
      },
    ],
  },
  {
    slug: "us-dailymed-drug-labels",
    name: "DailyMed (NLM drug labels)",
    description: "Look up US drug labels (structured product labels) by drug name, list drug names and NDC codes from the National Library of Medicine.",
    category: "health",
    homepage: "https://dailymed.nlm.nih.gov/dailymed/app-support-web-services.cfm",
    baseUrl: "https://dailymed.nlm.nih.gov",
    ops: [
      {
        path: "/dailymed/services/v2/spls.json",
        operationId: "searchLabels",
        summary: "Find drug labels (SPLs) by drug name",
        tags: ["drugs", "labels"],
        params: [
          p("drug_name", "string", "atorvastatin", { required: true, description: "Brand or generic drug name" }),
          p("pagesize", "integer", 5, { required: true, description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
      {
        path: "/dailymed/services/v2/drugnames.json",
        operationId: "searchDrugNames",
        summary: "List drug names matching a prefix",
        tags: ["drugs"],
        params: [
          p("drug_name", "string", "atorva", { required: true, description: "Start of a drug name" }),
          p("pagesize", "integer", 5, { required: true, description: "Results per page" }),
        ],
      },
      {
        path: "/dailymed/services/v2/ndcs.json",
        operationId: "listNdcCodes",
        summary: "List National Drug Codes",
        tags: ["drugs", "ndc"],
        params: [
          p("pagesize", "integer", 5, { required: true, description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "us-cdc-environmental-health-tracking",
    name: "CDC Environmental Public Health Tracking",
    description: "Browse CDC's tracking network of environmental health topics (air quality, asthma, heat, lead, drinking water) and the indicators measured under each.",
    category: "health",
    homepage: "https://ephtracking.cdc.gov/apihelp",
    baseUrl: "https://ephtracking.cdc.gov",
    ops: [
      {
        path: "/apigateway/api/v1/contentareas/json",
        operationId: "listContentAreas",
        summary: "List environmental health topic areas",
        tags: ["environment", "health"],
        params: [
        ],
      },
      {
        path: "/apigateway/api/v1/indicators/{contentAreaId}",
        operationId: "listIndicators",
        summary: "List indicators under a topic area",
        tags: ["environment", "health"],
        params: [
          p("contentAreaId", "integer", 1, { in: "path", description: "Topic area id from listContentAreas" }),
        ],
      },
    ],
  },
  {
    slug: "us-nci-genomic-data-commons",
    name: "NCI Genomic Data Commons",
    description: "List US National Cancer Institute research projects and anonymised cancer cases by disease type and primary site.",
    category: "health",
    homepage: "https://docs.gdc.cancer.gov/API/Users_Guide/Getting_Started/",
    baseUrl: "https://api.gdc.cancer.gov",
    ops: [
      {
        path: "/projects",
        operationId: "listProjects",
        summary: "List cancer research projects",
        tags: ["cancer", "research"],
        params: [
          p("size", "integer", 5, { required: true, description: "Projects to return" }),
          p("from", "integer", 0, { description: "Offset" }),
        ],
      },
      {
        path: "/projects/{projectId}",
        operationId: "getProject",
        summary: "Get one project by id",
        tags: ["cancer", "research"],
        params: [
          p("projectId", "string", "TCGA-LUAD", { in: "path", description: "Project id, e.g. TCGA-LUAD" }),
        ],
      },
      {
        path: "/cases",
        operationId: "listCases",
        summary: "List cases",
        tags: ["cancer", "cases"],
        params: [
          p("size", "integer", 3, { required: true, description: "Cases to return" }),
          p("from", "integer", 0, { description: "Offset" }),
        ],
      },
    ],
  },
  {
    slug: "us-hhs-poverty-guidelines",
    name: "HHS Poverty Guidelines",
    description: "Get the official US federal poverty guideline income for a year and household size, used for benefit eligibility and pricing studies.",
    category: "government",
    homepage: "https://aspe.hhs.gov/topics/poverty-economic-mobility/poverty-guidelines/poverty-guidelines-api",
    baseUrl: "https://aspe.hhs.gov",
    ops: [
      {
        path: "/topics/poverty-economic-mobility/poverty-guidelines/api/{year}/us/{householdSize}",
        operationId: "getPovertyGuideline",
        summary: "Poverty guideline income for the 48 contiguous states and DC",
        tags: ["poverty", "income"],
        params: [
          p("year", "string", "2024", { in: "path", description: "Guideline year" }),
          p("householdSize", "string", "4", { in: "path", description: "People in the household (1-8)" }),
        ],
      },
    ],
  },
  {
    slug: "us-ncats-substance-registry",
    name: "NCATS Global Substance Registration System",
    description: "Search the FDA/NIH registry of substances in medicines (names, UNII codes, structures, relationships).",
    category: "health",
    homepage: "https://gsrs.ncats.nih.gov/#/api",
    baseUrl: "https://gsrs.ncats.nih.gov",
    ops: [
      {
        path: "/api/v1/substances/search",
        operationId: "searchSubstances",
        summary: "Search substances by name or code",
        tags: ["substances", "drugs"],
        params: [
          p("q", "string", "aspirin", { required: true, description: "Substance name, UNII or CAS number" }),
          p("top", "integer", 1, { required: true, description: "Results to return" }),
          p("skip", "integer", 0, { description: "Results to skip" }),
        ],
      },
    ],
  },
  {
    slug: "us-samhsa-treatment-locator",
    name: "SAMHSA FindTreatment.gov Locator",
    description: "Find US substance-use and mental-health treatment facilities near a location, with services offered.",
    category: "health",
    homepage: "https://findtreatment.gov/locator",
    baseUrl: "https://findtreatment.gov",
    ops: [
      {
        path: "/locator/exportsAsJson/v2",
        operationId: "findFacilities",
        summary: "List treatment facilities near a point",
        tags: ["treatment", "facilities"],
        params: [
          p("sType", "string", "SA", { required: true, description: "SA = substance use, MH = mental health, BOTH" }),
          p("sAddr", "string", "38.9,-77.03", { required: true, description: "Latitude,longitude (or a ZIP code)" }),
          p("pageSize", "integer", 3, { required: true, description: "Results per page" }),
          p("page", "integer", 1, { required: true, description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "us-human-phenotype-ontology",
    name: "Human Phenotype Ontology (Jackson Laboratory)",
    description: "Search the standard vocabulary of human disease symptoms and signs used in clinical and rare-disease data.",
    category: "health",
    homepage: "https://ontology.jax.org/api/hp/docs",
    baseUrl: "https://ontology.jax.org",
    ops: [
      {
        path: "/api/hp/search",
        operationId: "searchTerms",
        summary: "Search phenotype terms",
        tags: ["ontology", "clinical"],
        params: [
          p("q", "string", "seizure", { required: true, description: "Search words" }),
          p("limit", "integer", 5, { required: true, description: "Results to return" }),
        ],
      },
    ],
  },
  {
    slug: "us-myhealthfinder",
    name: "MyHealthfinder (HHS prevention topics)",
    description: "Search HHS plain-language prevention and wellness topics, the consumer health content US agencies and insurers reuse.",
    category: "health",
    homepage: "https://odphp.health.gov/our-work/national-health-initiatives/health-literacy/consumer-health-content/free-web-content/apis-developers",
    baseUrl: "https://odphp.health.gov",
    ops: [
      {
        path: "/myhealthfinder/api/v4/topicsearch.json",
        operationId: "searchTopics",
        summary: "Search health topics by keyword",
        tags: ["health-topics"],
        params: [
          p("keyword", "string", "diabetes", { required: true, description: "Search word" }),
          p("lang", "string", "en", { description: "en or es" }),
        ],
      },
      {
        path: "/myhealthfinder/api/v4/itemlist.json",
        operationId: "listTopics",
        summary: "List all topics or categories",
        tags: ["health-topics"],
        params: [
          p("Type", "string", "topic", { required: true, description: "topic or category" }),
          p("lang", "string", "en", { description: "en or es" }),
        ],
      },
    ],
  },
  {
    slug: "us-pubtator3",
    name: "PubTator3 (NCBI biomedical literature)",
    description: "Search biomedical papers with genes, diseases and chemicals already tagged, and look up the standard id of a biomedical entity.",
    category: "science",
    homepage: "https://www.ncbi.nlm.nih.gov/research/pubtator3/api",
    baseUrl: "https://www.ncbi.nlm.nih.gov",
    ops: [
      {
        path: "/research/pubtator3-api/search/",
        operationId: "searchLiterature",
        summary: "Search PubMed papers by text or entity",
        tags: ["literature", "biomedical"],
        params: [
          p("text", "string", "telehealth", { required: true, description: "Search words or an entity id" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
      {
        path: "/research/pubtator3-api/entity/autocomplete/",
        operationId: "autocompleteEntity",
        summary: "Find the standard id of a gene, disease or chemical",
        tags: ["entities"],
        params: [
          p("query", "string", "remdesivir", { required: true, description: "Start of an entity name" }),
        ],
      },
    ],
  },
  {
    slug: "us-pmc-id-converter",
    name: "PubMed Central ID Converter",
    description: "Convert between PubMed ids, PubMed Central ids and DOIs for a paper.",
    category: "science",
    homepage: "https://pmc.ncbi.nlm.nih.gov/tools/id-converter-api/",
    baseUrl: "https://pmc.ncbi.nlm.nih.gov",
    ops: [
      {
        path: "/tools/idconv/api/v1/articles/",
        operationId: "convertIds",
        summary: "Convert article ids",
        tags: ["literature", "identifiers"],
        params: [
          p("ids", "string", "PMC3531190", { required: true, description: "Comma-separated PMCIDs, PMIDs or DOIs" }),
          p("format", "string", "json", { required: true, description: "Must be json" }),
        ],
      },
    ],
  },
  {
    slug: "us-ercot-grid-dashboards",
    name: "ERCOT Grid Dashboards (Texas)",
    description: "Live Texas power grid figures from the grid operator: fuel mix, supply and demand, wholesale prices and operating reserves.",
    category: "data",
    homepage: "https://www.ercot.com/gridmktinfo/dashboards",
    baseUrl: "https://www.ercot.com",
    ops: [
      {
        path: "/api/1/services/read/dashboards/fuel-mix.json",
        operationId: "getFuelMix",
        summary: "Generation by fuel type in 5-minute steps",
        tags: ["electricity", "fuel-mix"],
        params: [
        ],
      },
      {
        path: "/api/1/services/read/dashboards/supply-demand.json",
        operationId: "getSupplyDemand",
        summary: "Hourly demand, capacity and forecast",
        tags: ["electricity", "demand"],
        params: [
        ],
      },
      {
        path: "/api/1/services/read/dashboards/system-wide-prices.json",
        operationId: "getSystemWidePrices",
        summary: "Real-time and day-ahead settlement point prices by hub and zone",
        tags: ["electricity", "prices"],
        params: [
        ],
      },
      {
        path: "/api/1/services/read/dashboards/daily-prc.json",
        operationId: "getOperatingReserves",
        summary: "Grid condition and physical responsive capability",
        tags: ["electricity", "reserves"],
        params: [
        ],
      },
    ],
  },
  {
    slug: "us-miso-grid",
    name: "MISO Real-Time Grid Data (US Midwest)",
    description: "Live figures from the Midcontinent grid operator covering 15 US states: fuel mix, load versus forecast and a system snapshot.",
    category: "data",
    homepage: "https://www.misoenergy.org/markets-and-operations/rtdataapis/",
    baseUrl: "https://public-api.misoenergy.org",
    ops: [
      {
        path: "/api/FuelMix",
        operationId: "getFuelMix",
        summary: "Current generation by fuel category",
        tags: ["electricity", "fuel-mix"],
        params: [
        ],
      },
      {
        path: "/api/RealTimeTotalLoad",
        operationId: "getRealTimeTotalLoad",
        summary: "Cleared, forecast and actual load for today",
        tags: ["electricity", "demand"],
        params: [
        ],
      },
      {
        path: "/api/Snapshot",
        operationId: "getSnapshot",
        summary: "Current system snapshot (demand, forecast, imports)",
        tags: ["electricity"],
        params: [
        ],
      },
    ],
  },
  {
    slug: "us-doe-osti",
    name: "OSTI.GOV (US Department of Energy research)",
    description: "Search research reports, papers, patents and datasets funded by the US Department of Energy.",
    category: "science",
    homepage: "https://www.osti.gov/api/v1/docs",
    baseUrl: "https://www.osti.gov",
    ops: [
      {
        path: "/api/v1/records",
        operationId: "searchRecords",
        summary: "Search DOE-funded research records",
        tags: ["research", "energy"],
        params: [
          p("q", "string", "hydrogen", { required: true, description: "Search words" }),
          p("rows", "integer", 5, { required: true, description: "Records per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
      {
        path: "/dataexplorer/api/v1/records",
        operationId: "searchDatasets",
        summary: "Search DOE scientific datasets",
        tags: ["research", "datasets"],
        params: [
          p("q", "string", "battery", { required: true, description: "Search words" }),
          p("rows", "integer", 3, { required: true, description: "Records per page" }),
        ],
      },
    ],
  },
  {
    slug: "us-transmission-lines",
    name: "US Electric Power Transmission Lines (HIFLD)",
    description: "Query the federal map layer of US high-voltage transmission lines by owner, voltage or status.",
    category: "data",
    homepage: "https://hifld-geoplatform.hub.arcgis.com/",
    baseUrl: "https://services2.arcgis.com",
    ops: [
      {
        path: "/FiaPA4ga0iQKduv3/arcgis/rest/services/US_Electric_Power_Transmission_Lines/FeatureServer/0/query",
        operationId: "queryTransmissionLines",
        summary: "List transmission lines matching a filter",
        tags: ["electricity", "infrastructure"],
        params: [
          p("where", "string", "OWNER='PACIFICORP'", { required: true, description: "SQL-style filter, e.g. OWNER='PACIFICORP' or VOLTAGE>=500" }),
          p("outFields", "string", "ID,TYPE,STATUS,OWNER,VOLTAGE,SUB_1,SUB_2", { required: true, description: "Comma-separated field names to return" }),
          p("resultRecordCount", "integer", 5, { required: true, description: "Maximum rows to return" }),
          p("returnGeometry", "string", "false", { required: true, description: "Keep false to leave out map shapes" }),
          p("f", "string", "json", { required: true, description: "Must be json" }),
        ],
      },
    ],
  },
  {
    slug: "us-hud-open-data-layers",
    name: "HUD Housing Data Layers",
    description: "Query US Department of Housing and Urban Development data: Fair Market Rents by area, Low-Income Housing Tax Credit projects and public housing buildings.",
    category: "government",
    homepage: "https://hudgis-hud.opendata.arcgis.com/",
    baseUrl: "https://services.arcgis.com",
    ops: [
      {
        path: "/VTyQ9soqVukalItT/arcgis/rest/services/Fair_Market_Rents/FeatureServer/0/query",
        operationId: "queryFairMarketRents",
        summary: "Fair Market Rents by area",
        tags: ["housing", "rents"],
        params: [
          p("where", "string", "1=1", { required: true, description: "SQL-style filter; 1=1 returns everything" }),
          p("outFields", "string", "*", { required: true, description: "Comma-separated field names to return" }),
          p("resultRecordCount", "integer", 5, { required: true, description: "Maximum rows to return" }),
          p("returnGeometry", "string", "false", { required: true, description: "Keep false to leave out map shapes" }),
          p("f", "string", "json", { required: true, description: "Must be json" }),
        ],
      },
      {
        path: "/VTyQ9soqVukalItT/arcgis/rest/services/LIHTC/FeatureServer/0/query",
        operationId: "queryLihtcProjects",
        summary: "Low-Income Housing Tax Credit projects",
        tags: ["housing", "lihtc"],
        params: [
          p("where", "string", "PROJ_ST='VT'", { required: true, description: "SQL-style filter, e.g. PROJ_ST='VT' (state)" }),
          p("outFields", "string", "PROJECT,PROJ_CTY,N_UNITS,YR_PIS", { required: true, description: "Comma-separated field names to return" }),
          p("resultRecordCount", "integer", 5, { required: true, description: "Maximum rows to return" }),
          p("returnGeometry", "string", "false", { required: true, description: "Keep false to leave out map shapes" }),
          p("f", "string", "json", { required: true, description: "Must be json" }),
        ],
      },
      {
        path: "/VTyQ9soqVukalItT/arcgis/rest/services/Public_Housing_Buildings/FeatureServer/0/query",
        operationId: "queryPublicHousingBuildings",
        summary: "Public housing buildings",
        tags: ["housing", "public-housing"],
        params: [
          p("where", "string", "STD_ST='VT'", { required: true, description: "SQL-style filter, e.g. STD_ST='VT' (state)" }),
          p("outFields", "string", "*", { required: true, description: "Comma-separated field names to return" }),
          p("resultRecordCount", "integer", 5, { required: true, description: "Maximum rows to return" }),
          p("returnGeometry", "string", "false", { required: true, description: "Keep false to leave out map shapes" }),
          p("f", "string", "json", { required: true, description: "Must be json" }),
        ],
      },
    ],
  },
  {
    slug: "us-hud-open-data-catalog",
    name: "HUD Open Data Catalog",
    description: "Search HUD's catalogue of housing datasets (rents, income limits, assisted housing, opportunity zones).",
    category: "government",
    homepage: "https://hudgis-hud.opendata.arcgis.com/",
    baseUrl: "https://hudgis-hud.opendata.arcgis.com",
    ops: [
      {
        path: "/api/search/v1/collections/dataset/items",
        operationId: "searchDatasets",
        summary: "Search HUD datasets",
        tags: ["housing", "catalog"],
        params: [
          p("q", "string", "fair market rent", { required: true, description: "Search words" }),
          p("limit", "integer", 3, { required: true, description: "Number of datasets to return" }),
        ],
      },
    ],
  },
  {
    slug: "us-hud-housing-counselors",
    name: "HUD Housing Counseling Agencies",
    description: "Find HUD-approved housing counselling agencies near a point, with services and languages.",
    category: "government",
    homepage: "https://data.hud.gov/housing_counseling.html",
    baseUrl: "https://data.hud.gov",
    ops: [
      {
        path: "/Housing_Counselor/searchByLocation",
        operationId: "searchByLocation",
        summary: "Housing counselling agencies near a point",
        tags: ["housing", "counseling"],
        params: [
          p("Lat", "number", 38.9, { required: true, description: "Latitude" }),
          p("Long", "number", -77.03, { required: true, description: "Longitude" }),
          p("Distance", "integer", 5, { required: true, description: "Radius in miles" }),
          p("RowLimit", "integer", 3, { required: true, description: "Maximum agencies to return" }),
        ],
      },
    ],
  },
  {
    slug: "us-la-county-assessor",
    name: "Los Angeles County Assessor Parcels",
    description: "Look up Los Angeles County property parcels by address and get assessed values, use type and building details.",
    category: "places",
    homepage: "https://portal.assessor.lacounty.gov/",
    baseUrl: "https://portal.assessor.lacounty.gov",
    ops: [
      {
        path: "/api/search",
        operationId: "searchParcels",
        summary: "Search parcels by address or parcel number",
        tags: ["property", "parcels"],
        params: [
          p("search", "string", "500 W Temple St", { required: true, description: "Street address or assessor id number (AIN)" }),
        ],
      },
      {
        path: "/api/parceldetail",
        operationId: "getParcelDetail",
        summary: "Parcel detail by assessor id number",
        tags: ["property", "parcels"],
        params: [
          p("ain", "string", "8940365501", { required: true, description: "10-digit assessor id number from searchParcels" }),
        ],
      },
    ],
  },
  {
    slug: "us-philadelphia-open-data-sql",
    name: "Philadelphia Open Data (Carto SQL)",
    description: "Run read-only SQL over Philadelphia's public tables: property assessments (opa_properties_public), building permits (permits), business licences (business_licenses) and more.",
    category: "places",
    homepage: "https://cityofphiladelphia.github.io/carto-api-explorer/",
    baseUrl: "https://phl.carto.com",
    ops: [
      {
        path: "/api/v2/sql",
        operationId: "runSql",
        summary: "Run a SQL SELECT over Philadelphia public tables",
        tags: ["property", "permits", "sql"],
        params: [
          p("q", "string", "SELECT parcel_number,location,market_value FROM opa_properties_public LIMIT 5", { required: true, description: "SQL SELECT statement; always include a LIMIT" }),
        ],
      },
    ],
  },
  {
    slug: "us-aviation-weather-center",
    name: "Aviation Weather Center (NOAA)",
    description: "Current airport weather observations, terminal forecasts and airport facts for any ICAO airport code.",
    category: "weather",
    homepage: "https://aviationweather.gov/data/api/",
    baseUrl: "https://aviationweather.gov",
    ops: [
      {
        path: "/api/data/metar",
        operationId: "getMetar",
        summary: "Latest weather observation (METAR) for airports",
        tags: ["aviation", "weather"],
        params: [
          p("ids", "string", "KJFK", { required: true, description: "ICAO airport codes, comma-separated" }),
          p("format", "string", "json", { required: true, description: "Must be json" }),
        ],
      },
      {
        path: "/api/data/taf",
        operationId: "getTaf",
        summary: "Terminal forecast (TAF) for airports",
        tags: ["aviation", "weather"],
        params: [
          p("ids", "string", "KJFK", { required: true, description: "ICAO airport codes, comma-separated" }),
          p("format", "string", "json", { required: true, description: "Must be json" }),
        ],
      },
      {
        path: "/api/data/airport",
        operationId: "getAirport",
        summary: "Airport location, runways and frequencies",
        tags: ["aviation", "airports"],
        params: [
          p("ids", "string", "KJFK", { required: true, description: "ICAO airport codes, comma-separated" }),
          p("format", "string", "json", { required: true, description: "Must be json" }),
        ],
      },
    ],
  },
  {
    slug: "us-faa-airport-events",
    name: "FAA National Airspace System Status",
    description: "See which US airports currently have ground stops, delay programmes or closures.",
    category: "travel",
    homepage: "https://nasstatus.faa.gov/",
    baseUrl: "https://nasstatus.faa.gov",
    ops: [
      {
        path: "/api/airport-events",
        operationId: "listAirportEvents",
        summary: "Airports with active delays, ground stops or closures",
        tags: ["aviation", "delays"],
        params: [
        ],
      },
    ],
  },
  {
    slug: "us-fmcsa-carrier-census",
    name: "FMCSA Motor Carrier Census (US DOT)",
    description: "Look up a US trucking or bus company by DOT number or legal name: address, fleet size, drivers, cargo and operating status.",
    category: "business",
    homepage: "https://data.transportation.gov/Trucking-and-Motorcoaches/Company-Census-File/az4n-8mr2",
    baseUrl: "https://data.transportation.gov",
    ops: [
      {
        path: "/resource/az4n-8mr2.json",
        operationId: "getCarrierByDotNumber",
        summary: "Carrier record by USDOT number",
        tags: ["trucking", "carriers"],
        params: [
          p("dot_number", "string", "2247505", { required: true, description: "USDOT number" }),
        ],
      },
    ],
  },
  {
    slug: "us-noaa-tides-and-currents",
    name: "NOAA Tides & Currents (CO-OPS)",
    description: "Water levels, tide predictions and station facts at US ports and coastal stations, used for port and shipping operations.",
    category: "weather",
    homepage: "https://api.tidesandcurrents.noaa.gov/api/prod/",
    baseUrl: "https://api.tidesandcurrents.noaa.gov",
    ops: [
      {
        path: "/mdapi/prod/webapi/stations/{stationId}.json",
        operationId: "getStation",
        summary: "Station facts by id",
        tags: ["tides", "stations"],
        params: [
          p("stationId", "string", "8518750", { in: "path", description: "Station id, e.g. 8518750 = The Battery, New York" }),
        ],
      },
      {
        path: "/api/prod/datagetter",
        operationId: "getObservations",
        summary: "Latest or dated observations for a station",
        tags: ["tides", "water-level"],
        params: [
          p("station", "string", "8518750", { required: true, description: "Station id" }),
          p("product", "string", "water_level", { required: true, description: "water_level, predictions, wind, air_temperature, water_temperature" }),
          p("date", "string", "latest", { required: true, description: "latest, today or recent" }),
          p("datum", "string", "MLLW", { required: true, description: "Vertical datum, e.g. MLLW" }),
          p("time_zone", "string", "gmt", { required: true, description: "gmt, lst or lst_ldt" }),
          p("units", "string", "metric", { required: true, description: "metric or english" }),
          p("format", "string", "json", { required: true, description: "Must be json" }),
        ],
      },
    ],
  },
  {
    slug: "us-army-corps-water-data",
    name: "US Army Corps of Engineers Water Data (CWMS)",
    description: "List Army Corps districts and look up their dams, locks and gauges on US inland waterways.",
    category: "data",
    homepage: "https://cwms-data.usace.army.mil/cwms-data/swagger-ui.html",
    baseUrl: "https://cwms-data.usace.army.mil",
    ops: [
      {
        path: "/cwms-data/offices",
        operationId: "listOffices",
        summary: "List Army Corps offices and districts",
        tags: ["waterways", "offices"],
        params: [
        ],
      },
      {
        path: "/cwms-data/locations",
        operationId: "getLocations",
        summary: "Look up a dam, lock or gauge location by name",
        tags: ["waterways", "locations"],
        params: [
          p("office", "string", "NWDP", { required: true, description: "Office code from listOffices, e.g. NWDP (Portland)" }),
          p("names", "string", "BON", { required: true, description: "Location name, e.g. BON (Bonneville Dam)" }),
        ],
      },
    ],
  },
  {
    slug: "us-cbp-border-wait-times",
    name: "CBP Border Wait Times",
    description: "Current wait times for commercial trucks, cars and pedestrians at every US land border crossing with Canada and Mexico.",
    category: "travel",
    homepage: "https://bwt.cbp.gov/",
    baseUrl: "https://bwt.cbp.gov",
    ops: [
      {
        path: "/api/bwtnew",
        operationId: "listBorderWaitTimes",
        summary: "Current wait times at all land ports of entry",
        tags: ["border", "logistics"],
        params: [
        ],
      },
    ],
  },
  {
    slug: "us-cbp-airport-wait-times",
    name: "CBP Airport Wait Times",
    description: "List the US international airports and terminals for which Customs and Border Protection reports passenger processing times.",
    category: "travel",
    homepage: "https://awt.cbp.gov/",
    baseUrl: "https://awt.cbp.gov",
    ops: [
      {
        path: "/api/airports",
        operationId: "listAirports",
        summary: "Airports and terminals covered",
        tags: ["airports", "customs"],
        params: [
        ],
      },
    ],
  },
  {
    slug: "us-mbta-transit",
    name: "MBTA (Boston transit)",
    description: "Boston-area subway, bus, commuter rail and ferry lines, routes and stops.",
    category: "travel",
    homepage: "https://api-v3.mbta.com/docs/swagger/index.html",
    baseUrl: "https://api-v3.mbta.com",
    ops: [
      {
        path: "/lines",
        operationId: "listLines",
        summary: "List transit lines",
        tags: ["transit", "lines"],
        params: [
        ],
      },
      {
        path: "/routes",
        operationId: "listRoutes",
        summary: "List routes with type and destinations",
        tags: ["transit", "routes"],
        params: [
        ],
      },
      {
        path: "/stops/{stopId}",
        operationId: "getStop",
        summary: "Get a stop or station by id",
        tags: ["transit", "stops"],
        params: [
          p("stopId", "string", "place-sstat", { in: "path", description: "Stop id, e.g. place-sstat (South Station)" }),
        ],
      },
    ],
  },
  {
    slug: "us-septa-regional-rail",
    name: "SEPTA Regional Rail (Philadelphia)",
    description: "Live positions and lateness of Philadelphia regional rail trains.",
    category: "travel",
    homepage: "https://www3.septa.org/",
    baseUrl: "https://www3.septa.org",
    ops: [
      {
        path: "/api/TrainView/index.php",
        operationId: "getTrainView",
        summary: "All regional rail trains in service now",
        tags: ["transit", "rail"],
        params: [
        ],
      },
    ],
  },
  {
    slug: "us-metro-transit-nextrip",
    name: "Metro Transit NexTrip (Minneapolis-St Paul)",
    description: "Twin Cities bus and light rail routes and the stops along each.",
    category: "travel",
    homepage: "https://svc.metrotransit.org/swagger/index.html",
    baseUrl: "https://svc.metrotransit.org",
    ops: [
      {
        path: "/nextrip/routes",
        operationId: "listRoutes",
        summary: "List transit routes",
        tags: ["transit", "routes"],
        params: [
        ],
      },
      {
        path: "/nextrip/stops/{routeId}/{directionId}",
        operationId: "listStops",
        summary: "List stops on a route and direction",
        tags: ["transit", "stops"],
        params: [
          p("routeId", "string", "901", { in: "path", description: "Route id from listRoutes, e.g. 901 (Blue Line)" }),
          p("directionId", "string", "0", { in: "path", description: "Direction id, 0 or 1" }),
        ],
      },
    ],
  },
  {
    slug: "us-amtraker-stations",
    name: "Amtraker (Amtrak live data)",
    description: "Look up an Amtrak station and the trains currently scheduled through it, from Amtrak's public train tracker.",
    category: "travel",
    homepage: "https://github.com/piemadd/amtrak",
    baseUrl: "https://api-v3.amtraker.com",
    ops: [
      {
        path: "/v3/stations/{stationCode}",
        operationId: "getStation",
        summary: "Station facts and trains serving it now",
        tags: ["rail", "amtrak"],
        params: [
          p("stationCode", "string", "NYP", { in: "path", description: "Amtrak station code, e.g. NYP, CHI, WAS" }),
        ],
      },
    ],
  },
  {
    slug: "us-capital-bikeshare",
    name: "Capital Bikeshare (Washington DC)",
    description: "Bike-share station locations and live bike and dock availability in the Washington DC region.",
    category: "travel",
    homepage: "https://capitalbikeshare.com/system-data",
    baseUrl: "https://gbfs.capitalbikeshare.com",
    ops: [
      {
        path: "/gbfs/en/station_information.json",
        operationId: "getStationInformation",
        summary: "Station names, locations and capacity",
        tags: ["bikeshare", "stations"],
        params: [
        ],
      },
      {
        path: "/gbfs/en/station_status.json",
        operationId: "getStationStatus",
        summary: "Live bikes and docks available per station",
        tags: ["bikeshare", "availability"],
        params: [
        ],
      },
    ],
  },
  {
    slug: "us-maryland-chart-traffic",
    name: "Maryland CHART Traffic Feeds",
    description: "Live Maryland highway incidents and traffic camera locations from the state highway administration.",
    category: "travel",
    homepage: "https://chart.maryland.gov/DataFeeds/GetDataFeeds",
    baseUrl: "https://chart.maryland.gov",
    ops: [
      {
        path: "/DataFeeds/GetIncidentJson",
        operationId: "listIncidents",
        summary: "Active traffic incidents",
        tags: ["traffic", "incidents"],
        params: [
        ],
      },
      {
        path: "/DataFeeds/GetCamerasJson",
        operationId: "listCameras",
        summary: "Traffic camera locations and feeds",
        tags: ["traffic", "cameras"],
        params: [
        ],
      },
    ],
  },
  {
    slug: "us-bts-geodata-catalog",
    name: "US DOT National Transportation Atlas",
    description: "Search the Bureau of Transportation Statistics map datasets: ports, freight corridors, airports, rail lines, intermodal facilities.",
    category: "data",
    homepage: "https://geodata.bts.gov/",
    baseUrl: "https://geodata.bts.gov",
    ops: [
      {
        path: "/api/search/v1/collections/dataset/items",
        operationId: "searchDatasets",
        summary: "Search transportation datasets",
        tags: ["transport", "catalog"],
        params: [
          p("q", "string", "ports", { required: true, description: "Search words" }),
          p("limit", "integer", 3, { required: true, description: "Number of datasets to return" }),
        ],
      },
    ],
  },
  {
    slug: "us-usda-plants",
    name: "USDA PLANTS Database",
    description: "Look up US plants and crops by name or USDA symbol: classification, native status and characteristics.",
    category: "science",
    homepage: "https://plants.usda.gov/",
    baseUrl: "https://plantsservices.sc.egov.usda.gov",
    ops: [
      {
        path: "/api/PlantSearch",
        operationId: "searchPlants",
        summary: "Search plants by common or scientific name",
        tags: ["plants", "crops"],
        params: [
          p("searchText", "string", "maple", { required: true, description: "Common or scientific name" }),
        ],
      },
      {
        path: "/api/PlantProfile",
        operationId: "getPlantProfile",
        summary: "Plant profile by USDA symbol",
        tags: ["plants", "crops"],
        params: [
          p("symbol", "string", "ABBA", { required: true, description: "USDA plant symbol from searchPlants" }),
        ],
      },
    ],
  },
  {
    slug: "us-plant-hardiness-zones",
    name: "USDA Plant Hardiness Zone by ZIP",
    description: "Get the USDA plant hardiness zone and winter temperature range for a US ZIP code.",
    category: "science",
    homepage: "https://phzmapi.org/",
    baseUrl: "https://phzmapi.org",
    ops: [
      {
        path: "/{zip}.json",
        operationId: "getZoneByZip",
        summary: "Hardiness zone for a ZIP code",
        tags: ["agriculture", "climate"],
        params: [
          p("zip", "string", "20001", { in: "path", description: "5-digit US ZIP code" }),
        ],
      },
    ],
  },
  {
    slug: "us-drought-monitor",
    name: "US Drought Monitor",
    description: "Weekly share of the United States in each drought severity class, the measure used for farm disaster programmes.",
    category: "weather",
    homepage: "https://droughtmonitor.unl.edu/DmData/DataDownload/WebServiceInfo.aspx",
    baseUrl: "https://usdmdataservices.unl.edu",
    ops: [
      {
        path: "/api/USStatistics/GetDroughtSeverityStatisticsByAreaPercent",
        operationId: "getNationalDroughtStatistics",
        summary: "Weekly percent of US area in each drought class",
        tags: ["drought", "agriculture"],
        params: [
          p("aoi", "string", "us", { required: true, description: "us for the whole country" }),
          p("startdate", "string", "1/1/2026", { required: true, description: "Start date, M/D/YYYY" }),
          p("enddate", "string", "2/1/2026", { required: true, description: "End date, M/D/YYYY" }),
          p("statisticsType", "integer", 1, { required: true, description: "1 = cumulative, 2 = categorical" }),
        ],
      },
    ],
  },
  {
    slug: "us-iowa-environmental-mesonet",
    name: "Iowa Environmental Mesonet",
    description: "Current and daily weather from airport and farm-belt station networks across the US, run by Iowa State University.",
    category: "weather",
    homepage: "https://mesonet.agron.iastate.edu/api/1/docs",
    baseUrl: "https://mesonet.agron.iastate.edu",
    ops: [
      {
        path: "/api/1/currents.json",
        operationId: "getCurrentConditions",
        summary: "Latest observation for a station",
        tags: ["weather", "stations"],
        params: [
          p("station", "string", "DSM", { required: true, description: "Station id, e.g. DSM (Des Moines)" }),
        ],
      },
      {
        path: "/api/1/daily.json",
        operationId: "getDailySummary",
        summary: "Daily high, low and precipitation for a station",
        tags: ["weather", "daily"],
        params: [
          p("station", "string", "DSM", { required: true, description: "Station id" }),
          p("network", "string", "IA_ASOS", { required: true, description: "Network id, e.g. IA_ASOS (state code + _ASOS)" }),
          p("date", "string", "2026-11-01", { required: true, description: "Date, YYYY-MM-DD" }),
        ],
      },
      {
        path: "/api/1/network/{networkId}.json",
        operationId: "listNetworkStations",
        summary: "List stations in a network",
        tags: ["weather", "stations"],
        params: [
          p("networkId", "string", "IA_ASOS", { in: "path", description: "Network id, e.g. IA_ASOS" }),
        ],
      },
    ],
  },
  {
    slug: "us-acis-climate-data",
    name: "ACIS Climate Data (NOAA Regional Climate Centers)",
    description: "Daily temperature and precipitation records for US weather stations, the source used for crop insurance and energy demand studies.",
    category: "weather",
    homepage: "https://www.rcc-acis.org/docs_webservices.html",
    baseUrl: "https://data.rcc-acis.org",
    ops: [
      {
        path: "/StnMeta",
        operationId: "findStations",
        summary: "Find weather stations in a county",
        tags: ["climate", "stations"],
        params: [
          p("county", "string", "50007", { required: true, description: "5-digit county FIPS code" }),
          p("output", "string", "json", { description: "Output format" }),
        ],
      },
      {
        path: "/StnData",
        operationId: "getStationData",
        summary: "Daily records for one station",
        tags: ["climate", "daily"],
        params: [
          p("sid", "string", "KBTV", { required: true, description: "Station id, e.g. KBTV" }),
          p("sdate", "string", "2026-11-01", { required: true, description: "Start date" }),
          p("edate", "string", "2026-11-05", { required: true, description: "End date" }),
          p("elems", "string", "maxt,mint,pcpn", { required: true, description: "Elements: maxt, mint, pcpn, snow, snwd" }),
          p("output", "string", "json", { description: "Output format" }),
        ],
      },
    ],
  },
  {
    slug: "us-usda-snow-and-water",
    name: "USDA Snow and Water Supply (AWDB)",
    description: "Snowpack and water supply readings from USDA SNOTEL stations in the western US, used for irrigation and hydropower planning.",
    category: "weather",
    homepage: "https://wcc.sc.egov.usda.gov/awdbRestApi/swagger-ui/index.html",
    baseUrl: "https://wcc.sc.egov.usda.gov",
    ops: [
      {
        path: "/awdbRestApi/services/v1/stations",
        operationId: "getStations",
        summary: "Station facts by station triplet",
        tags: ["snow", "stations"],
        params: [
          p("stationTriplets", "string", "302:OR:SNTL", { required: true, description: "Station triplet id:state:network" }),
        ],
      },
      {
        path: "/awdbRestApi/services/v1/data",
        operationId: "getStationData",
        summary: "Daily readings for a station",
        tags: ["snow", "water"],
        params: [
          p("stationTriplets", "string", "302:OR:SNTL", { required: true, description: "Station triplet" }),
          p("elements", "string", "WTEQ", { required: true, description: "Element code, e.g. WTEQ (snow water equivalent), PREC, TAVG" }),
          p("duration", "string", "DAILY", { required: true, description: "DAILY, MONTHLY or HOURLY" }),
          p("beginDate", "string", "2026-11-01", { required: true, description: "Start date" }),
          p("endDate", "string", "2026-11-05", { required: true, description: "End date" }),
        ],
      },
    ],
  },
  {
    slug: "us-usgs-water-services",
    name: "USGS Water Services (stream gauges)",
    description: "Latest streamflow and water-level readings from US Geological Survey gauges.",
    category: "science",
    homepage: "https://waterservices.usgs.gov/docs/instantaneous-values/",
    baseUrl: "https://waterservices.usgs.gov",
    ops: [
      {
        path: "/nwis/iv/",
        operationId: "getInstantaneousValues",
        summary: "Latest readings for a gauge",
        tags: ["water", "streamflow"],
        params: [
          p("sites", "string", "01646500", { required: true, description: "USGS site number, e.g. 01646500 (Potomac at Little Falls)" }),
          p("parameterCd", "string", "00060", { required: true, description: "Parameter code: 00060 = discharge, 00065 = gauge height" }),
          p("format", "string", "json", { required: true, description: "Must be json" }),
        ],
      },
    ],
  },
  {
    slug: "us-noaa-water-prediction",
    name: "NOAA National Water Prediction Service",
    description: "River gauge status, flood stages and forecasts from the US National Weather Service.",
    category: "weather",
    homepage: "https://api.water.noaa.gov/nwps/v1/docs/",
    baseUrl: "https://api.water.noaa.gov",
    ops: [
      {
        path: "/nwps/v1/gauges/{gaugeId}",
        operationId: "getGauge",
        summary: "Gauge facts, flood categories and current status",
        tags: ["rivers", "flooding"],
        params: [
          p("gaugeId", "string", "PTTP1", { in: "path", description: "Gauge id, e.g. PTTP1 (Ohio River at Pittsburgh)" }),
        ],
      },
    ],
  },
  {
    slug: "us-usgs-volcano-hazards",
    name: "USGS Volcano Hazards",
    description: "US volcanoes with current alert levels and aviation colour codes.",
    category: "science",
    homepage: "https://volcanoes.usgs.gov/hans-public/api/volcano/",
    baseUrl: "https://volcanoes.usgs.gov",
    ops: [
      {
        path: "/hans-public/api/volcano/getElevatedVolcanoes",
        operationId: "listElevatedVolcanoes",
        summary: "Volcanoes currently above normal alert level",
        tags: ["volcanoes", "alerts"],
        params: [
        ],
      },
      {
        path: "/hans-public/api/volcano/getMonitoredVolcanoes",
        operationId: "listMonitoredVolcanoes",
        summary: "All monitored US volcanoes with alert status",
        tags: ["volcanoes"],
        params: [
        ],
      },
    ],
  },
  {
    slug: "us-nifc-wildfires",
    name: "NIFC Wildland Fire Incidents",
    description: "Current US wildfires and this year's fire perimeters from the National Interagency Fire Center.",
    category: "weather",
    homepage: "https://data-nifc.opendata.arcgis.com/",
    baseUrl: "https://services3.arcgis.com",
    ops: [
      {
        path: "/T4QMspbfLg3qTGWY/arcgis/rest/services/WFIGS_Incident_Locations_Current/FeatureServer/0/query",
        operationId: "queryCurrentIncidents",
        summary: "Active wildfire incidents",
        tags: ["wildfire", "incidents"],
        params: [
          p("where", "string", "POOState='US-CA'", { required: true, description: "SQL-style filter, e.g. POOState='US-CA' or 1=1" }),
          p("outFields", "string", "IncidentName,IncidentSize,PercentContained,FireDiscoveryDateTime", { required: true, description: "Comma-separated field names to return" }),
          p("resultRecordCount", "integer", 5, { required: true, description: "Maximum rows to return" }),
          p("returnGeometry", "string", "false", { required: true, description: "Keep false to leave out map shapes" }),
          p("f", "string", "json", { required: true, description: "Must be json" }),
        ],
      },
      {
        path: "/T4QMspbfLg3qTGWY/arcgis/rest/services/WFIGS_Interagency_Perimeters_YearToDate/FeatureServer/0/query",
        operationId: "queryPerimetersYearToDate",
        summary: "Fire perimeters recorded this year",
        tags: ["wildfire", "perimeters"],
        params: [
          p("where", "string", "attr_POOState='US-CA'", { required: true, description: "SQL-style filter, e.g. attr_POOState='US-CA'" }),
          p("outFields", "string", "poly_IncidentName,poly_GISAcres", { required: true, description: "Comma-separated field names to return" }),
          p("resultRecordCount", "integer", 5, { required: true, description: "Maximum rows to return" }),
          p("returnGeometry", "string", "false", { required: true, description: "Keep false to leave out map shapes" }),
          p("f", "string", "json", { required: true, description: "Must be json" }),
        ],
      },
    ],
  },
  {
    slug: "us-fema-geospatial-catalog",
    name: "FEMA Geospatial Resource Center",
    description: "Search FEMA map datasets: flood hazard layers, disaster declarations, shelters and risk indexes.",
    category: "government",
    homepage: "https://gis-fema.hub.arcgis.com/",
    baseUrl: "https://gis-fema.hub.arcgis.com",
    ops: [
      {
        path: "/api/search/v1/collections/dataset/items",
        operationId: "searchDatasets",
        summary: "Search FEMA datasets",
        tags: ["disaster", "catalog"],
        params: [
          p("q", "string", "flood", { required: true, description: "Search words" }),
          p("limit", "integer", 3, { required: true, description: "Number of datasets to return" }),
        ],
      },
    ],
  },
  {
    slug: "us-national-map-access",
    name: "USGS National Map Download (TNM Access)",
    description: "Find downloadable US elevation, hydrography, boundary and imagery products for an area.",
    category: "places",
    homepage: "https://tnmaccess.nationalmap.gov/api/v1/docs",
    baseUrl: "https://tnmaccess.nationalmap.gov",
    ops: [
      {
        path: "/api/v1/datasets",
        operationId: "listDatasets",
        summary: "List National Map dataset families",
        tags: ["maps", "catalog"],
        params: [
        ],
      },
      {
        path: "/api/v1/products",
        operationId: "searchProducts",
        summary: "Find products for a dataset within a bounding box",
        tags: ["maps", "products"],
        params: [
          p("datasets", "string", "National Elevation Dataset (NED) 1/3 arc-second", { required: true, description: "Dataset name from listDatasets" }),
          p("bbox", "string", "-105.1,39.6,-104.9,39.8", { required: true, description: "minLon,minLat,maxLon,maxLat" }),
          p("max", "integer", 3, { required: true, description: "Products to return" }),
        ],
      },
    ],
  },
  {
    slug: "us-usgs-publications",
    name: "USGS Publications Warehouse",
    description: "Search US Geological Survey reports on minerals, water, energy resources and hazards.",
    category: "science",
    homepage: "https://pubs.usgs.gov/documentation/web_service_documentation",
    baseUrl: "https://pubs.usgs.gov",
    ops: [
      {
        path: "/pubs-services/publication/",
        operationId: "searchPublications",
        summary: "Search USGS publications",
        tags: ["research", "minerals"],
        params: [
          p("q", "string", "lithium", { required: true, description: "Search words" }),
          p("page_size", "integer", 3, { required: true, description: "Results per page" }),
          p("page_number", "integer", 1, { description: "Page number" }),
        ],
      },
      {
        path: "/pubs-services/publication/{publicationId}",
        operationId: "getPublication",
        summary: "Get one publication by id",
        tags: ["research"],
        params: [
          p("publicationId", "string", "70283719", { in: "path", description: "Publication id from searchPublications" }),
        ],
      },
    ],
  },
  {
    slug: "us-usgs-sciencebase",
    name: "USGS ScienceBase Catalog",
    description: "Search US Geological Survey datasets and data releases.",
    category: "science",
    homepage: "https://www.usgs.gov/sciencebase-instructions-and-documentation/api-and-web-services",
    baseUrl: "https://www.sciencebase.gov",
    ops: [
      {
        path: "/catalog/items",
        operationId: "searchItems",
        summary: "Search ScienceBase items",
        tags: ["datasets", "research"],
        params: [
          p("q", "string", "lithium", { required: true, description: "Search words" }),
          p("format", "string", "json", { required: true, description: "Must be json" }),
          p("max", "integer", 3, { required: true, description: "Items to return" }),
        ],
      },
      {
        path: "/catalog/item/{itemId}",
        operationId: "getItem",
        summary: "Get one item by id",
        tags: ["datasets"],
        params: [
          p("itemId", "string", "4f4e4760e4b07f02db47df9c", { in: "path", description: "Item id from searchItems" }),
          p("format", "string", "json", { required: true, description: "Must be json" }),
        ],
      },
    ],
  },
  {
    slug: "us-arin-rdap",
    name: "ARIN Registry (North American internet numbers)",
    description: "Find which organisation holds a North American IP address block or network number.",
    category: "developer",
    homepage: "https://www.arin.net/resources/registry/whois/rdap/",
    baseUrl: "https://rdap.arin.net",
    ops: [
      {
        path: "/registry/ip/{ip}",
        operationId: "getIpNetwork",
        summary: "Registration of the network holding an IP address",
        tags: ["internet", "ip"],
        params: [
          p("ip", "string", "8.8.8.8", { in: "path", description: "IPv4 or IPv6 address" }),
        ],
      },
      {
        path: "/registry/autnum/{asn}",
        operationId: "getAutonomousSystem",
        summary: "Registration of an autonomous system number",
        tags: ["internet", "asn"],
        params: [
          p("asn", "string", "15169", { in: "path", description: "AS number without the AS prefix" }),
        ],
      },
    ],
  },
  {
    slug: "peeringdb-interconnection",
    name: "PeeringDB",
    description: "Look up internet exchanges and networks: where operators interconnect, by country or network number.",
    category: "developer",
    homepage: "https://docs.peeringdb.com/api_specs/",
    baseUrl: "https://www.peeringdb.com",
    ops: [
      {
        path: "/api/ix",
        operationId: "listInternetExchanges",
        summary: "Internet exchanges in a country",
        tags: ["internet", "exchanges"],
        params: [
          p("country", "string", "US", { required: true, description: "2-letter country code" }),
          p("limit", "integer", 5, { required: true, description: "Results to return" }),
        ],
      },
      {
        path: "/api/net",
        operationId: "getNetworkByAsn",
        summary: "Network record by AS number",
        tags: ["internet", "networks"],
        params: [
          p("asn", "integer", 15169, { required: true, description: "AS number" }),
        ],
      },
    ],
  },
  {
    slug: "us-justice-department-news",
    name: "US Department of Justice News",
    description: "Latest Justice Department press releases and blog posts: enforcement actions, settlements, indictments.",
    category: "government",
    homepage: "https://www.justice.gov/developer/api-documentation/api_v1",
    baseUrl: "https://www.justice.gov",
    ops: [
      {
        path: "/api/v1/press_releases.json",
        operationId: "listPressReleases",
        summary: "Latest press releases",
        tags: ["enforcement", "news"],
        params: [
          p("pagesize", "integer", 5, { required: true, description: "Results per page (max 50)" }),
          p("page", "integer", 0, { description: "Page number from 0" }),
        ],
      },
      {
        path: "/api/v1/blog_entries.json",
        operationId: "listBlogEntries",
        summary: "Latest blog entries",
        tags: ["news"],
        params: [
          p("pagesize", "integer", 3, { required: true, description: "Results per page (max 50)" }),
          p("page", "integer", 0, { description: "Page number from 0" }),
        ],
      },
    ],
  },
  {
    slug: "us-govinfo-bulk-data",
    name: "GovInfo Bulk Data (US GPO)",
    description: "List the official bulk files of US bills and the Federal Register, with links to each XML document.",
    category: "government",
    homepage: "https://www.govinfo.gov/bulkdata",
    baseUrl: "https://www.govinfo.gov",
    ops: [
      {
        path: "/bulkdata/json/BILLS/{congress}",
        operationId: "listBillFolders",
        summary: "List bill folders for a Congress",
        tags: ["congress", "bills"],
        params: [
          p("congress", "string", "118", { in: "path", description: "Congress number, e.g. 118" }),
        ],
      },
      {
        path: "/bulkdata/json/FR/{year}/{month}",
        operationId: "listFederalRegisterIssues",
        summary: "List Federal Register issues for a month",
        tags: ["federal-register"],
        params: [
          p("year", "string", "2026", { in: "path", description: "Year" }),
          p("month", "string", "11", { in: "path", description: "Month, 2 digits" }),
        ],
      },
    ],
  },
  {
    slug: "us-oyez-supreme-court",
    name: "Oyez (US Supreme Court cases)",
    description: "US Supreme Court cases by term, with questions presented, decisions and votes.",
    category: "government",
    homepage: "https://github.com/walkerdb/supreme_court_transcripts",
    baseUrl: "https://api.oyez.org",
    ops: [
      {
        path: "/cases",
        operationId: "listCases",
        summary: "List cases for a term",
        tags: ["courts", "cases"],
        params: [
          p("filter", "string", "term:2023", { required: true, description: "term:YYYY" }),
          p("per_page", "integer", 5, { required: true, description: "Cases to return" }),
        ],
      },
      {
        path: "/cases/{term}/{docket}",
        operationId: "getCase",
        summary: "Case detail by term and docket number",
        tags: ["courts", "cases"],
        params: [
          p("term", "string", "2023", { in: "path", description: "Term year" }),
          p("docket", "string", "22-451", { in: "path", description: "Docket number" }),
        ],
      },
    ],
  },
  {
    slug: "us-massachusetts-legislature",
    name: "Massachusetts Legislature",
    description: "Massachusetts bills and legislative committees.",
    category: "government",
    homepage: "https://malegislature.gov/api/swagger/index.html",
    baseUrl: "https://malegislature.gov",
    ops: [
      {
        path: "/api/GeneralCourts/{generalCourt}/Committees",
        operationId: "listCommittees",
        summary: "List committees of a General Court",
        tags: ["legislature", "committees"],
        params: [
          p("generalCourt", "string", "194", { in: "path", description: "General Court number, e.g. 194 (2025-2026)" }),
        ],
      },
      {
        path: "/api/GeneralCourts/{generalCourt}/Documents/{billNumber}",
        operationId: "getDocument",
        summary: "Get a bill by number",
        tags: ["legislature", "bills"],
        params: [
          p("generalCourt", "string", "194", { in: "path", description: "General Court number" }),
          p("billNumber", "string", "H1", { in: "path", description: "Bill number, e.g. H1 or S3" }),
        ],
      },
    ],
  },
  {
    slug: "us-south-dakota-legislature",
    name: "South Dakota Legislature",
    description: "South Dakota legislative sessions, bills and members.",
    category: "government",
    homepage: "https://sdlegislature.gov/",
    baseUrl: "https://sdlegislature.gov",
    ops: [
      {
        path: "/api/Sessions",
        operationId: "listSessions",
        summary: "List legislative sessions",
        tags: ["legislature", "sessions"],
        params: [
        ],
      },
      {
        path: "/api/Bills/Session/Light/{sessionId}",
        operationId: "listBills",
        summary: "List bills in a session",
        tags: ["legislature", "bills"],
        params: [
          p("sessionId", "string", "70", { in: "path", description: "Session id from listSessions" }),
        ],
      },
      {
        path: "/api/SessionMembers/Session/{sessionId}",
        operationId: "listSessionMembers",
        summary: "List legislators in a session",
        tags: ["legislature", "members"],
        params: [
          p("sessionId", "string", "70", { in: "path", description: "Session id from listSessions" }),
        ],
      },
    ],
  },
  {
    slug: "us-oregon-legislature",
    name: "Oregon Legislature",
    description: "List Oregon legislative sessions with their keys and dates.",
    category: "government",
    homepage: "https://www.oregonlegislature.gov/citizen_engagement/Pages/data.aspx",
    baseUrl: "https://api.oregonlegislature.gov",
    ops: [
      {
        path: "/odata/odataservice.svc/LegislativeSessions",
        operationId: "listSessions",
        summary: "List legislative sessions",
        tags: ["legislature", "sessions"],
        params: [
        ],
      },
    ],
  },
  {
    slug: "us-legistar-city-councils",
    name: "Legistar (US city council records)",
    description: "List the councils, committees and boards of US cities and counties that publish through Legistar (e.g. seattle, chicago, phoenix).",
    category: "government",
    homepage: "https://webapi.legistar.com/Help",
    baseUrl: "https://webapi.legistar.com",
    ops: [
      {
        path: "/v1/{client}/bodies",
        operationId: "listBodies",
        summary: "List a city's legislative bodies and committees",
        tags: ["local-government", "councils"],
        params: [
          p("client", "string", "seattle", { in: "path", description: "City code, e.g. seattle, chicago, phoenix" }),
        ],
      },
      {
        path: "/v1/{client}/bodytypes",
        operationId: "listBodyTypes",
        summary: "List a city's body types",
        tags: ["local-government"],
        params: [
          p("client", "string", "seattle", { in: "path", description: "City code" }),
        ],
      },
    ],
  },
  {
    slug: "us-opm-operating-status",
    name: "OPM Federal Operating Status",
    description: "Whether US federal offices in the Washington DC area are open, delayed or closed today.",
    category: "government",
    homepage: "https://www.opm.gov/policy-data-oversight/snow-dismissal-procedures/current-status/",
    baseUrl: "https://www.opm.gov",
    ops: [
      {
        path: "/json/operatingstatus.json",
        operationId: "getOperatingStatus",
        summary: "Current federal government operating status",
        tags: ["federal", "status"],
        params: [
        ],
      },
    ],
  },
  {
    slug: "littlesis-power-network",
    name: "LittleSis",
    description: "Trace ties between US companies, executives, lobbyists, donors and officials: board seats, donations, ownership.",
    category: "business",
    homepage: "https://littlesis.org/api",
    baseUrl: "https://littlesis.org",
    ops: [
      {
        path: "/api/entities/search",
        operationId: "searchEntities",
        summary: "Search people and organisations",
        tags: ["influence", "entities"],
        params: [
          p("q", "string", "blackrock", { required: true, description: "Name to search for" }),
        ],
      },
      {
        path: "/api/entities/{entityId}",
        operationId: "getEntity",
        summary: "Get a person or organisation by id",
        tags: ["influence", "entities"],
        params: [
          p("entityId", "string", "14629", { in: "path", description: "Entity id from searchEntities" }),
        ],
      },
      {
        path: "/api/entities/{entityId}/relationships",
        operationId: "listRelationships",
        summary: "List an entity's relationships",
        tags: ["influence", "relationships"],
        params: [
          p("entityId", "string", "14629", { in: "path", description: "Entity id from searchEntities" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "us-nasa-earthdata-cmr",
    name: "NASA Earthdata (Common Metadata Repository)",
    description: "Search NASA's catalogue of Earth-observation datasets and the individual satellite files within them.",
    category: "science",
    homepage: "https://cmr.earthdata.nasa.gov/search/site/docs/search/api.html",
    baseUrl: "https://cmr.earthdata.nasa.gov",
    ops: [
      {
        path: "/search/collections.json",
        operationId: "searchCollections",
        summary: "Search datasets by keyword",
        tags: ["satellite", "datasets"],
        params: [
          p("keyword", "string", "landsat", { required: true, description: "Search words" }),
          p("page_size", "integer", 3, { required: true, description: "Results per page" }),
        ],
      },
      {
        path: "/search/granules.json",
        operationId: "searchGranules",
        summary: "List files in a dataset",
        tags: ["satellite", "files"],
        params: [
          p("short_name", "string", "MOD09GA", { required: true, description: "Dataset short name from searchCollections" }),
          p("page_size", "integer", 2, { required: true, description: "Results per page" }),
        ],
      },
    ],
  },
  {
    slug: "us-nasa-technical-reports",
    name: "NASA Technical Reports Server",
    description: "Search NASA technical reports, papers and patents.",
    category: "science",
    homepage: "https://ntrs.nasa.gov/api/openapi/",
    baseUrl: "https://ntrs.nasa.gov",
    ops: [
      {
        path: "/api/citations/search",
        operationId: "searchCitations",
        summary: "Search NASA technical reports",
        tags: ["research", "aerospace"],
        params: [
          p("q", "string", "hydrogen", { required: true, description: "Search words" }),
        ],
      },
    ],
  },
  {
    slug: "us-nasa-exoplanet-archive",
    name: "NASA Exoplanet Archive",
    description: "Query NASA's table of confirmed planets beyond the solar system.",
    category: "science",
    homepage: "https://exoplanetarchive.ipac.caltech.edu/docs/TAP/usingTAP.html",
    baseUrl: "https://exoplanetarchive.ipac.caltech.edu",
    ops: [
      {
        path: "/TAP/sync",
        operationId: "queryTable",
        summary: "Run a query over the archive tables",
        tags: ["astronomy", "planets"],
        params: [
          p("query", "string", "select top 5 pl_name,disc_year from pscomppars", { required: true, description: "ADQL query; use 'select top N' to keep results small" }),
          p("format", "string", "json", { required: true, description: "Must be json" }),
        ],
      },
    ],
  },
  {
    slug: "us-nist-data-repository",
    name: "NIST Public Data Repository",
    description: "Search datasets, reference data and software published by the US National Institute of Standards and Technology.",
    category: "science",
    homepage: "https://data.nist.gov/sdp/",
    baseUrl: "https://data.nist.gov",
    ops: [
      {
        path: "/rmm/records",
        operationId: "searchRecords",
        summary: "Search NIST datasets",
        tags: ["standards", "datasets"],
        params: [
          p("searchphrase", "string", "battery", { required: true, description: "Search words" }),
          p("size", "integer", 1, { required: true, description: "Records to return" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "us-texas-geographic-data",
    name: "Texas Geographic Information Office DataHub",
    description: "Search Texas statewide map data collections: lidar, imagery, parcels, addresses, flood data.",
    category: "places",
    homepage: "https://data.geographic.texas.gov/",
    baseUrl: "https://api.tnris.org",
    ops: [
      {
        path: "/api/v1/collections",
        operationId: "searchCollections",
        summary: "Search Texas data collections",
        tags: ["texas", "maps"],
        params: [
          p("limit", "integer", 3, { required: true, description: "Collections to return" }),
          p("search", "string", "lidar", { description: "Search words" }),
          p("offset", "integer", 0, { description: "Offset" }),
        ],
      },
    ],
  },
  {
    slug: "us-california-state-geoportal",
    name: "California State Geoportal",
    description: "Search California state agency map datasets: parcels, fire, water, transport, boundaries.",
    category: "places",
    homepage: "https://gis.data.ca.gov/",
    baseUrl: "https://gis.data.ca.gov",
    ops: [
      {
        path: "/api/search/v1/collections/dataset/items",
        operationId: "searchDatasets",
        summary: "Search California datasets",
        tags: ["california", "catalog"],
        params: [
          p("q", "string", "parcels", { required: true, description: "Search words" }),
          p("limit", "integer", 3, { required: true, description: "Number of datasets to return" }),
        ],
      },
    ],
  },
  {
    slug: "us-utah-geospatial-data",
    name: "Utah Geospatial Resource Center",
    description: "Search Utah statewide map datasets: parcels, addresses, roads, land ownership.",
    category: "places",
    homepage: "https://opendata.gis.utah.gov/",
    baseUrl: "https://opendata.gis.utah.gov",
    ops: [
      {
        path: "/api/search/v1/collections/dataset/items",
        operationId: "searchDatasets",
        summary: "Search Utah datasets",
        tags: ["utah", "catalog"],
        params: [
          p("q", "string", "parcels", { required: true, description: "Search words" }),
          p("limit", "integer", 3, { required: true, description: "Number of datasets to return" }),
        ],
      },
    ],
  },
  {
    slug: "us-florida-geospatial-data",
    name: "Florida Geospatial Open Data Portal",
    description: "Search Florida statewide map datasets: parcels, flood zones, roads, boundaries.",
    category: "places",
    homepage: "https://geodata.floridagio.gov/",
    baseUrl: "https://geodata.floridagio.gov",
    ops: [
      {
        path: "/api/search/v1/collections/dataset/items",
        operationId: "searchDatasets",
        summary: "Search Florida datasets",
        tags: ["florida", "catalog"],
        params: [
          p("q", "string", "parcels", { required: true, description: "Search words" }),
          p("limit", "integer", 3, { required: true, description: "Number of datasets to return" }),
        ],
      },
    ],
  },
  {
    slug: "us-los-angeles-geohub",
    name: "Los Angeles GeoHub",
    description: "Search City of Los Angeles map datasets: zoning, permits, council districts, infrastructure.",
    category: "places",
    homepage: "https://geohub.lacity.org/",
    baseUrl: "https://geohub.lacity.org",
    ops: [
      {
        path: "/api/search/v1/collections/dataset/items",
        operationId: "searchDatasets",
        summary: "Search Los Angeles datasets",
        tags: ["los-angeles", "catalog"],
        params: [
          p("q", "string", "zoning", { required: true, description: "Search words" }),
          p("limit", "integer", 3, { required: true, description: "Number of datasets to return" }),
        ],
      },
    ],
  },
  {
    slug: "us-dc-open-data",
    name: "Open Data DC",
    description: "Search Washington DC government datasets: building permits, property, business licences, crime, transport.",
    category: "places",
    homepage: "https://opendata.dc.gov/",
    baseUrl: "https://opendata.dc.gov",
    ops: [
      {
        path: "/api/search/v1/collections/dataset/items",
        operationId: "searchDatasets",
        summary: "Search DC datasets",
        tags: ["washington-dc", "catalog"],
        params: [
          p("q", "string", "permits", { required: true, description: "Search words" }),
          p("limit", "integer", 3, { required: true, description: "Number of datasets to return" }),
        ],
      },
    ],
  },
  {
    slug: "uk-contracts-finder-ocds",
    name: "UK Contracts Finder",
    description: "Search UK public-sector tender and contract award notices in the Open Contracting format.",
    category: "government",
    homepage: "https://www.contractsfinder.service.gov.uk/apidocumentation",
    baseUrl: "https://www.contractsfinder.service.gov.uk",
    ops: [
      {
        path: "/Published/Notices/OCDS/Search",
        operationId: "searchNotices",
        summary: "Search contract notices",
        tags: ["procurement", "tenders"],
        params: [
          p("limit", "integer", 5, { required: true, description: "Notices to return" }),
          p("stages", "string", "award", { description: "planning, tender, award or implementation" }),
          p("publishedFrom", "string", "2026-11-01T00:00:00Z", { description: "Earliest publication time" }),
          p("publishedTo", "string", "2026-12-01T00:00:00Z", { description: "Latest publication time" }),
        ],
      },
    ],
  },
  {
    slug: "uk-find-a-tender",
    name: "UK Find a Tender",
    description: "High-value UK public procurement notices and awards as Open Contracting release packages.",
    category: "government",
    homepage: "https://www.find-tender.service.gov.uk/Developer/Documentation",
    baseUrl: "https://www.find-tender.service.gov.uk",
    ops: [
      {
        path: "/api/1.0/ocdsReleasePackages",
        operationId: "listReleasePackages",
        summary: "List recent notices",
        tags: ["procurement", "tenders"],
        params: [
          p("limit", "integer", 5, { required: true, description: "Notices to return" }),
          p("stages", "string", "award", { description: "planning, tender or award" }),
          p("updatedFrom", "string", "2026-11-01T00:00:00", { description: "Earliest update time" }),
        ],
      },
    ],
  },
  {
    slug: "nl-tenderned",
    name: "TenderNed (Netherlands public tenders)",
    description: "Latest Dutch public procurement notices with buyer, deadline and description.",
    category: "government",
    homepage: "https://www.tenderned.nl/info/nl/over-tenderned/open-data",
    baseUrl: "https://www.tenderned.nl",
    ops: [
      {
        path: "/papi/tenderned-rs-tns/v2/publicaties",
        operationId: "listPublications",
        summary: "List recent tender publications",
        tags: ["procurement", "tenders"],
        params: [
          p("page", "integer", 0, { required: true, description: "Page number from 0" }),
          p("size", "integer", 5, { required: true, description: "Publications per page" }),
        ],
      },
      {
        path: "/papi/tenderned-rs-tns/v2/publicaties/{publicatieId}",
        operationId: "getPublication",
        summary: "Get one publication by id",
        tags: ["procurement", "tenders"],
        params: [
          p("publicatieId", "string", "452607", { in: "path", description: "Publication id from listPublications" }),
        ],
      },
    ],
  },
  {
    slug: "pl-ezamowienia-notices",
    name: "e-Zamowienia (Poland public procurement)",
    description: "Polish public procurement notices published in the national Public Procurement Bulletin within a date range.",
    category: "government",
    homepage: "https://ezamowienia.gov.pl/pl/integracja/",
    baseUrl: "https://ezamowienia.gov.pl",
    ops: [
      {
        path: "/mo-board/api/v1/notice",
        operationId: "listNotices",
        summary: "List procurement notices by type and date",
        tags: ["procurement", "tenders"],
        params: [
          p("NoticeType", "string", "ContractNotice", { required: true, description: "ContractNotice, TenderResultNotice, ContractPerformingNotice and others" }),
          p("PublicationDateFrom", "string", "2025-01-01T00:00:00", { required: true, description: "Start of publication window" }),
          p("PublicationDateTo", "string", "2025-01-03T00:00:00", { required: true, description: "End of publication window" }),
          p("PageSize", "integer", 5, { required: true, description: "Notices per page" }),
          p("PageNumber", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "uk-gateway-to-research",
    name: "UKRI Gateway to Research",
    description: "Search UK publicly funded research and innovation projects, the organisations taking part and the grants awarded.",
    category: "science",
    homepage: "https://gtr.ukri.org/resources/api.html",
    baseUrl: "https://gtr.ukri.org",
    ops: [
      {
        path: "/gtr/api/projects",
        operationId: "searchProjects",
        summary: "Search funded projects",
        tags: ["research", "grants"],
        params: [
          p("q", "string", "hydrogen", { required: true, description: "Search words" }),
          p("s", "integer", 10, { description: "Page size (10-100)" }),
          p("p", "integer", 1, { description: "Page number" }),
        ],
      },
      {
        path: "/gtr/api/organisations",
        operationId: "searchOrganisations",
        summary: "Search organisations in funded projects",
        tags: ["research", "organisations"],
        params: [
          p("q", "string", "rolls", { required: true, description: "Search words" }),
          p("s", "integer", 10, { description: "Page size (10-100)" }),
        ],
      },
      {
        path: "/gtr/api/funds",
        operationId: "listFunds",
        summary: "List grant awards",
        tags: ["research", "grants"],
        params: [
          p("s", "integer", 10, { required: true, description: "Page size (10-100)" }),
          p("p", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "imf-portwatch-chokepoints",
    name: "IMF PortWatch (shipping chokepoints)",
    description: "Daily ship transit counts and capacity through world shipping chokepoints such as Suez, Panama and Hormuz.",
    category: "data",
    homepage: "https://portwatch.imf.org/",
    baseUrl: "https://services9.arcgis.com",
    ops: [
      {
        path: "/weJ1QsnbMYJlCHdG/arcgis/rest/services/Daily_Chokepoints_Data/FeatureServer/0/query",
        operationId: "queryChokepointTransits",
        summary: "Daily vessel transits through a chokepoint",
        tags: ["shipping", "trade"],
        params: [
          p("where", "string", "portid='chokepoint1'", { required: true, description: "Filter, e.g. portid='chokepoint1' (Suez Canal); chokepoint2 = Panama Canal" }),
          p("outFields", "string", "date,portname,n_total,capacity", { required: true, description: "Fields to return" }),
          p("orderByFields", "string", "date DESC", { required: true, description: "Sort order" }),
          p("resultRecordCount", "integer", 5, { required: true, description: "Days to return" }),
          p("f", "string", "json", { required: true, description: "Must be json" }),
        ],
      },
    ],
  },
  {
    slug: "ch-swiss-parliament",
    name: "Swiss Parliament Web Services",
    description: "Members of the Swiss federal parliament and the items of business before it.",
    category: "government",
    homepage: "https://ws-old.parlament.ch/",
    baseUrl: "https://ws-old.parlament.ch",
    ops: [
      {
        path: "/councillors",
        operationId: "listCouncillors",
        summary: "List members of parliament",
        tags: ["parliament", "members"],
        params: [
          p("format", "string", "json", { required: true, description: "Must be json" }),
          p("lang", "string", "en", { description: "de, fr, it or en" }),
          p("pageNumber", "integer", 1, { description: "Page number" }),
        ],
      },
      {
        path: "/councillors/{id}",
        operationId: "getCouncillor",
        summary: "Get one member by id",
        tags: ["parliament", "members"],
        params: [
          p("id", "string", "4100", { in: "path", description: "Councillor id from listCouncillors" }),
          p("format", "string", "json", { required: true, description: "Must be json" }),
          p("lang", "string", "en", { description: "Language" }),
        ],
      },
      {
        path: "/affairs",
        operationId: "listAffairs",
        summary: "List items of parliamentary business",
        tags: ["parliament", "business"],
        params: [
          p("format", "string", "json", { required: true, description: "Must be json" }),
          p("lang", "string", "en", { description: "Language" }),
          p("pageNumber", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "ch-opendata-swiss",
    name: "opendata.swiss",
    description: "Search the Swiss federal, cantonal and city open-data catalogue.",
    category: "data",
    homepage: "https://handbook.opendata.swiss/de/content/nutzen/api-nutzen.html",
    baseUrl: "https://opendata.swiss",
    ops: [
      {
        path: "/api/3/action/package_search",
        operationId: "searchDatasets",
        summary: "Search Swiss open datasets",
        tags: ["catalog", "switzerland"],
        params: [
          p("q", "string", "energie", { required: true, description: "Search words" }),
          p("rows", "integer", 5, { required: true, description: "Datasets to return" }),
        ],
      },
    ],
  },
  {
    slug: "au-nsw-parliament-hansard",
    name: "NSW Parliament Hansard",
    description: "Sitting days of the New South Wales Parliament with links to each day's debates.",
    category: "government",
    homepage: "https://www.parliament.nsw.gov.au/hansard/Pages/Hansard-API.aspx",
    baseUrl: "https://api.parliament.nsw.gov.au",
    ops: [
      {
        path: "/api/hansard/search/year/{year}",
        operationId: "listSittingDays",
        summary: "List sitting days in a year",
        tags: ["parliament", "hansard"],
        params: [
          p("year", "string", "2024", { in: "path", description: "Year" }),
        ],
      },
    ],
  },
  {
    slug: "au-parliamentary-handbook",
    name: "Australian Parliamentary Handbook",
    description: "Every Australian federal parliament since 1901 with dates and party composition.",
    category: "government",
    homepage: "https://handbook.aph.gov.au/",
    baseUrl: "https://handbookapi.aph.gov.au",
    ops: [
      {
        path: "/api/parliaments",
        operationId: "listParliaments",
        summary: "List Australian parliaments with party make-up",
        tags: ["parliament", "history"],
        params: [
        ],
      },
    ],
  },
  {
    slug: "ca-health-product-registers",
    name: "Health Canada Drug and Device Registers",
    description: "Look up drugs authorised in Canada by brand name and medical device companies licensed to sell there.",
    category: "health",
    homepage: "https://health-products.canada.ca/api/documentation/dpd-documentation-en.html",
    baseUrl: "https://health-products.canada.ca",
    ops: [
      {
        path: "/api/drug/drugproduct/",
        operationId: "searchDrugProducts",
        summary: "Search authorised drug products by brand name",
        tags: ["drugs", "canada"],
        params: [
          p("brandname", "string", "tylenol", { required: true, description: "Brand name or part of it" }),
          p("type", "string", "json", { required: true, description: "Must be json" }),
          p("lang", "string", "en", { description: "en or fr" }),
        ],
      },
      {
        path: "/api/medical-devices/company/",
        operationId: "searchDeviceCompanies",
        summary: "Search licensed medical device companies",
        tags: ["devices", "canada"],
        params: [
          p("company_name", "string", "medtronic", { required: true, description: "Company name or part of it" }),
          p("type", "string", "json", { required: true, description: "Must be json" }),
        ],
      },
    ],
  },
  {
    slug: "uk-electoral-commission-donations",
    name: "UK Electoral Commission Political Finance",
    description: "Search donations reported by UK political parties and campaigners: donor, recipient, value and date.",
    category: "government",
    homepage: "https://search.electoralcommission.org.uk/",
    baseUrl: "https://search.electoralcommission.org.uk",
    ops: [
      {
        path: "/api/search/Donations",
        operationId: "searchDonations",
        summary: "Search reported political donations",
        tags: ["donations", "transparency"],
        params: [
          p("rows", "integer", 10, { required: true, description: "Results per page" }),
          p("currentPage", "integer", 1, { required: true, description: "Page number" }),
          p("query", "string", "unite", { description: "Donor or recipient name" }),
          p("sort", "string", "AcceptedDate", { description: "Sort field" }),
          p("order", "string", "desc", { description: "asc or desc" }),
        ],
      },
    ],
  },
  {
    slug: "br-senado-federal",
    name: "Brazilian Federal Senate Open Data",
    description: "Sitting Brazilian senators and bills before the Senate.",
    category: "government",
    homepage: "https://legis.senado.leg.br/dadosabertos/api-docs/swagger-ui/index.html",
    baseUrl: "https://legis.senado.leg.br",
    ops: [
      {
        path: "/dadosabertos/senador/lista/atual.json",
        operationId: "listSenators",
        summary: "List sitting senators",
        tags: ["parliament", "members"],
        params: [
        ],
      },
      {
        path: "/dadosabertos/materia/pesquisa/lista.json",
        operationId: "searchBills",
        summary: "Search Senate bills by type, year and keyword",
        tags: ["parliament", "bills"],
        params: [
          p("sigla", "string", "PL", { required: true, description: "Bill type, e.g. PL, PEC" }),
          p("ano", "string", "2025", { required: true, description: "Year" }),
          p("palavraChave", "string", "energia", { required: true, description: "Keyword" }),
        ],
      },
    ],
  },
  {
    slug: "br-camara-deputados",
    name: "Brazilian Chamber of Deputies Open Data",
    description: "Bills and proposals before Brazil's lower house.",
    category: "government",
    homepage: "https://dadosabertos.camara.leg.br/swagger/api.html",
    baseUrl: "https://dadosabertos.camara.leg.br",
    ops: [
      {
        path: "/api/v2/proposicoes",
        operationId: "listProposals",
        summary: "List bills by type and year",
        tags: ["parliament", "bills"],
        params: [
          p("itens", "integer", 5, { required: true, description: "Results per page" }),
          p("ano", "integer", 2025, { required: true, description: "Year" }),
          p("siglaTipo", "string", "PL", { required: true, description: "Proposal type, e.g. PL, PEC, MPV" }),
          p("pagina", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "jp-egov-laws",
    name: "Japan e-Gov Law Search",
    description: "Find Japanese laws and regulations by title or by words in the text.",
    category: "government",
    homepage: "https://laws.e-gov.go.jp/api/2/swagger-ui",
    baseUrl: "https://laws.e-gov.go.jp",
    ops: [
      {
        path: "/api/2/laws",
        operationId: "searchLawsByTitle",
        summary: "Find laws by title",
        tags: ["law", "japan"],
        params: [
          p("law_title", "string", "個人情報", { required: true, description: "Words in the law title (Japanese)" }),
          p("limit", "integer", 5, { required: true, description: "Results to return" }),
        ],
      },
      {
        path: "/api/2/keyword",
        operationId: "searchLawText",
        summary: "Find laws containing a keyword",
        tags: ["law", "japan"],
        params: [
          p("keyword", "string", "個人情報", { required: true, description: "Keyword (Japanese)" }),
          p("limit", "integer", 3, { required: true, description: "Results to return" }),
        ],
      },
    ],
  },
  {
    slug: "jp-diet-proceedings",
    name: "Japan National Diet Proceedings",
    description: "Search speeches and meetings of the Japanese parliament.",
    category: "government",
    homepage: "https://kokkai.ndl.go.jp/api.html",
    baseUrl: "https://kokkai.ndl.go.jp",
    ops: [
      {
        path: "/api/speech",
        operationId: "searchSpeeches",
        summary: "Search parliamentary speeches",
        tags: ["parliament", "speeches"],
        params: [
          p("any", "string", "デジタル", { required: true, description: "Search words (Japanese)" }),
          p("maximumRecords", "integer", 3, { required: true, description: "Results to return (1-100)" }),
          p("recordPacking", "string", "json", { required: true, description: "Must be json" }),
        ],
      },
      {
        path: "/api/meeting_list",
        operationId: "searchMeetings",
        summary: "Search meetings",
        tags: ["parliament", "meetings"],
        params: [
          p("any", "string", "デジタル", { required: true, description: "Search words (Japanese)" }),
          p("maximumRecords", "integer", 3, { required: true, description: "Results to return (1-100)" }),
          p("recordPacking", "string", "json", { required: true, description: "Must be json" }),
        ],
      },
    ],
  },
  {
    slug: "za-parliamentary-monitoring-group",
    name: "Parliamentary Monitoring Group (South Africa)",
    description: "South African bills and parliamentary committees.",
    category: "government",
    homepage: "https://api.pmg.org.za/",
    baseUrl: "https://api.pmg.org.za",
    ops: [
      {
        path: "/bill/",
        operationId: "listBills",
        summary: "List bills",
        tags: ["parliament", "bills"],
        params: [
          p("page", "integer", 0, { description: "Page number from 0" }),
        ],
      },
      {
        path: "/committee/",
        operationId: "listCommittees",
        summary: "List parliamentary committees",
        tags: ["parliament", "committees"],
        params: [
          p("page", "integer", 0, { description: "Page number from 0" }),
        ],
      },
    ],
  },
  {
    slug: "za-municipal-money",
    name: "Municipal Money (South African Treasury)",
    description: "Audited financial data for every South African municipality: income, spending, grants, audit opinions.",
    category: "finance",
    homepage: "https://municipaldata.treasury.gov.za/docs",
    baseUrl: "https://municipaldata.treasury.gov.za",
    ops: [
      {
        path: "/api/cubes/",
        operationId: "listCubes",
        summary: "List the available financial datasets",
        tags: ["municipal-finance"],
        params: [
        ],
      },
      {
        path: "/api/cubes/{cube}/facts",
        operationId: "getFacts",
        summary: "Get rows from a dataset",
        tags: ["municipal-finance"],
        params: [
          p("cube", "string", "municipalities", { in: "path", description: "Dataset name from listCubes" }),
          p("cut", "string", "municipality.province_code:WC", { required: true, description: "Filter as field:value" }),
          p("pagesize", "integer", 5, { required: true, description: "Rows per page" }),
        ],
      },
    ],
  },
  {
    slug: "be-flemish-parliament",
    name: "Flemish Parliament Open Data",
    description: "Sitting members of the Flemish Parliament with party and constituency.",
    category: "government",
    homepage: "https://www.vlaamsparlement.be/nl/parlementair-werk/dossiers/open-data",
    baseUrl: "https://ws.vlpar.be",
    ops: [
      {
        path: "/e/opendata/vv/huidige",
        operationId: "listCurrentMembers",
        summary: "List sitting members",
        tags: ["parliament", "members"],
        params: [
        ],
      },
    ],
  },
  {
    slug: "es-red-electrica",
    name: "Red Electrica de Espana (REData)",
    description: "Spanish electricity demand, generation mix and wholesale prices from the grid operator.",
    category: "data",
    homepage: "https://www.ree.es/en/datos/apidata",
    baseUrl: "https://apidatos.ree.es",
    ops: [
      {
        path: "/es/datos/demanda/evolucion",
        operationId: "getDemandEvolution",
        summary: "Electricity demand over a period",
        tags: ["electricity", "demand"],
        params: [
          p("start_date", "string", "2026-01-01T00:00", { required: true, description: "Start" }),
          p("end_date", "string", "2026-01-03T00:00", { required: true, description: "End" }),
          p("time_trunc", "string", "day", { required: true, description: "hour, day, month or year" }),
        ],
      },
      {
        path: "/es/datos/generacion/estructura-generacion",
        operationId: "getGenerationStructure",
        summary: "Generation by technology over a period",
        tags: ["electricity", "generation"],
        params: [
          p("start_date", "string", "2026-01-01T00:00", { required: true, description: "Start" }),
          p("end_date", "string", "2026-01-03T00:00", { required: true, description: "End" }),
          p("time_trunc", "string", "day", { required: true, description: "day, month or year" }),
        ],
      },
      {
        path: "/es/datos/mercados/precios-mercados-tiempo-real",
        operationId: "getMarketPrices",
        summary: "Hourly wholesale and regulated prices",
        tags: ["electricity", "prices"],
        params: [
          p("start_date", "string", "2026-01-01T00:00", { required: true, description: "Start" }),
          p("end_date", "string", "2026-01-01T23:59", { required: true, description: "End" }),
          p("time_trunc", "string", "hour", { required: true, description: "hour" }),
        ],
      },
    ],
  },
  {
    slug: "no-statnett-grid",
    name: "Statnett Nordic Power Flow",
    description: "Live Nordic electricity production, consumption and exchange by country from Norway's grid operator.",
    category: "data",
    homepage: "https://driftsdata.statnett.no/",
    baseUrl: "https://driftsdata.statnett.no",
    ops: [
      {
        path: "/restapi/ProductionConsumption/GetLatestDetailedOverview",
        operationId: "getLatestOverview",
        summary: "Current production, consumption and flows by country",
        tags: ["electricity", "nordics"],
        params: [
        ],
      },
    ],
  },
  {
    slug: "no-hvakosterstrommen",
    name: "Hva koster strommen (Norway power prices)",
    description: "Hourly electricity spot prices for each Norwegian price zone.",
    category: "finance",
    homepage: "https://www.hvakosterstrommen.no/strompris-api",
    baseUrl: "https://www.hvakosterstrommen.no",
    ops: [
      {
        path: "/api/v1/prices/{year}/{dayAndZone}.json",
        operationId: "getDayPrices",
        summary: "Hourly prices for a day and zone",
        tags: ["electricity", "prices"],
        params: [
          p("year", "string", "2026", { in: "path", description: "Year" }),
          p("dayAndZone", "string", "12-01_NO1", { in: "path", description: "MM-DD_zone, zone NO1 to NO5" }),
        ],
      },
    ],
  },
  {
    slug: "se-elprisetjustnu",
    name: "Elpriset just nu (Sweden power prices)",
    description: "Electricity spot prices for each Swedish price zone.",
    category: "finance",
    homepage: "https://www.elprisetjustnu.se/elpris-api",
    baseUrl: "https://www.elprisetjustnu.se",
    ops: [
      {
        path: "/api/v1/prices/{year}/{dayAndZone}.json",
        operationId: "getDayPrices",
        summary: "Prices for a day and zone",
        tags: ["electricity", "prices"],
        params: [
          p("year", "string", "2026", { in: "path", description: "Year" }),
          p("dayAndZone", "string", "12-01_SE3", { in: "path", description: "MM-DD_zone, zone SE1 to SE4" }),
        ],
      },
    ],
  },
  {
    slug: "nz-em6-electricity",
    name: "em6 (New Zealand electricity market)",
    description: "Current wholesale electricity prices by New Zealand grid zone.",
    category: "data",
    homepage: "https://www.em6.co.nz/",
    baseUrl: "https://api.em6.co.nz",
    ops: [
      {
        path: "/ords/em6/data_api/region/price/",
        operationId: "getRegionPrices",
        summary: "Latest price by grid zone",
        tags: ["electricity", "prices"],
        params: [
        ],
      },
    ],
  },
  {
    slug: "at-e-control-fuel-prices",
    name: "E-Control Fuel Prices (Austria)",
    description: "Cheapest petrol stations near a point in Austria, from the energy regulator's price register.",
    category: "finance",
    homepage: "https://www.e-control.at/spritpreisrechner",
    baseUrl: "https://api.e-control.at",
    ops: [
      {
        path: "/sprit/1.0/search/gas-stations/by-address",
        operationId: "searchStationsByAddress",
        summary: "Cheapest fuel stations near a point",
        tags: ["fuel", "prices"],
        params: [
          p("latitude", "number", 48.2, { required: true, description: "Latitude" }),
          p("longitude", "number", 16.37, { required: true, description: "Longitude" }),
          p("fuelType", "string", "DIE", { required: true, description: "DIE (diesel), SUP (petrol) or GAS (CNG)" }),
          p("includeClosed", "string", "false", { required: true, description: "Include closed stations" }),
        ],
      },
      {
        path: "/sprit/1.0/regions",
        operationId: "listRegions",
        summary: "List Austrian states and districts with codes",
        tags: ["fuel", "regions"],
        params: [
        ],
      },
    ],
  },
  {
    slug: "si-goriva-fuel-prices",
    name: "Goriva.si (Slovenia fuel prices)",
    description: "Fuel stations and current pump prices near a place in Slovenia.",
    category: "finance",
    homepage: "https://goriva.si/",
    baseUrl: "https://goriva.si",
    ops: [
      {
        path: "/api/v1/search/",
        operationId: "searchStations",
        summary: "Fuel stations and prices near a place",
        tags: ["fuel", "prices"],
        params: [
          p("position", "string", "Ljubljana", { required: true, description: "Place name" }),
          p("radius", "integer", 3000, { required: true, description: "Radius in metres" }),
        ],
      },
    ],
  },
  {
    slug: "de-autobahn",
    name: "Autobahn App API (Germany)",
    description: "Roadworks, closures and traffic warnings on German motorways, for freight and logistics planning.",
    category: "travel",
    homepage: "https://autobahn.api.bund.dev/",
    baseUrl: "https://verkehr.autobahn.de",
    ops: [
      {
        path: "/o/autobahn/",
        operationId: "listRoads",
        summary: "List motorway ids",
        tags: ["roads"],
        params: [
        ],
      },
      {
        path: "/o/autobahn/{roadId}/services/roadworks",
        operationId: "listRoadworks",
        summary: "Roadworks on a motorway",
        tags: ["roads", "roadworks"],
        params: [
          p("roadId", "string", "A1", { in: "path", description: "Motorway id from listRoads" }),
        ],
      },
      {
        path: "/o/autobahn/{roadId}/services/closure",
        operationId: "listClosures",
        summary: "Closures on a motorway",
        tags: ["roads", "closures"],
        params: [
          p("roadId", "string", "A1", { in: "path", description: "Motorway id" }),
        ],
      },
      {
        path: "/o/autobahn/{roadId}/services/warning",
        operationId: "listWarnings",
        summary: "Current traffic warnings on a motorway",
        tags: ["roads", "traffic"],
        params: [
          p("roadId", "string", "A1", { in: "path", description: "Motorway id" }),
        ],
      },
    ],
  },
  {
    slug: "de-dashboard-deutschland",
    name: "Dashboard Deutschland (Destatis)",
    description: "The German statistics office's set of current economic dashboards: economy, labour market, energy, construction, trade.",
    category: "data",
    homepage: "https://www.dashboard-deutschland.de/",
    baseUrl: "https://www.dashboard-deutschland.de",
    ops: [
      {
        path: "/api/dashboard/get",
        operationId: "listDashboards",
        summary: "List dashboards and the indicators on each",
        tags: ["economy", "germany"],
        params: [
        ],
      },
    ],
  },
  {
    slug: "se-jobtech-taxonomy",
    name: "JobTech Taxonomy (Sweden)",
    description: "Sweden's public labour-market taxonomy of occupations, skills and industries, used to code job ads and CVs.",
    category: "business",
    homepage: "https://jobtechdev.se/en/components/jobtech-taxonomy",
    baseUrl: "https://taxonomy.api.jobtechdev.se",
    ops: [
      {
        path: "/v1/taxonomy/main/concepts",
        operationId: "listConcepts",
        summary: "List concepts of a type (occupations, skills, etc.)",
        tags: ["skills", "occupations"],
        params: [
          p("type", "string", "occupation-name", { required: true, description: "Concept type from listConceptTypes, e.g. occupation-name, skill, ssyk-level-4" }),
          p("limit", "integer", 5, { required: true, description: "Concepts to return" }),
          p("offset", "integer", 0, { description: "Offset" }),
        ],
      },
      {
        path: "/v1/taxonomy/main/concept/types",
        operationId: "listConceptTypes",
        summary: "List concept types",
        tags: ["skills", "occupations"],
        params: [
        ],
      },
    ],
  },
  {
    slug: "no-fhi-health-statistics",
    name: "Norwegian Institute of Public Health Statistics",
    description: "Norwegian public health statistics: list the sources and the tables in each.",
    category: "health",
    homepage: "https://statistikk-data.fhi.no/swagger/index.html",
    baseUrl: "https://statistikk-data.fhi.no",
    ops: [
      {
        path: "/api/open/v1/Common/source",
        operationId: "listSources",
        summary: "List statistics sources",
        tags: ["health", "norway"],
        params: [
        ],
      },
      {
        path: "/api/open/v1/{sourceId}/Table",
        operationId: "listTables",
        summary: "List tables in a source",
        tags: ["health", "norway"],
        params: [
          p("sourceId", "string", "nokkel", { in: "path", description: "Source id from listSources" }),
        ],
      },
    ],
  },
  {
    slug: "es-datos-gob",
    name: "datos.gob.es (Spain open data catalogue)",
    description: "Browse and search Spain's national open-data catalogue by title.",
    category: "data",
    homepage: "https://datos.gob.es/en/apidata",
    baseUrl: "https://datos.gob.es",
    ops: [
      {
        path: "/apidata/catalog/dataset",
        operationId: "listDatasets",
        summary: "List datasets",
        tags: ["catalog", "spain"],
        params: [
          p("_pageSize", "integer", 3, { required: true, description: "Datasets per page" }),
          p("_page", "integer", 0, { description: "Page number from 0" }),
        ],
      },
      {
        path: "/apidata/catalog/dataset/title/{title}",
        operationId: "searchDatasetsByTitle",
        summary: "Find datasets by a word in the title",
        tags: ["catalog", "spain"],
        params: [
          p("title", "string", "empleo", { in: "path", description: "Word in the dataset title" }),
          p("_pageSize", "integer", 3, { required: true, description: "Datasets per page" }),
        ],
      },
    ],
  },
  {
    slug: "hr-open-data",
    name: "Croatia Open Data Portal",
    description: "Search Croatia's government open-data catalogue.",
    category: "data",
    homepage: "https://data.gov.hr/",
    baseUrl: "https://data.gov.hr",
    ops: [
      {
        path: "/ckan/api/3/action/package_search",
        operationId: "searchDatasets",
        summary: "Search datasets",
        tags: ["catalog", "croatia"],
        params: [
          p("q", "string", "proracun", { required: true, description: "Search words" }),
          p("rows", "integer", 3, { required: true, description: "Datasets to return" }),
        ],
      },
    ],
  },
  {
    slug: "ua-open-data",
    name: "Ukraine Open Data Portal",
    description: "Search Ukraine's government open-data catalogue.",
    category: "data",
    homepage: "https://data.gov.ua/",
    baseUrl: "https://data.gov.ua",
    ops: [
      {
        path: "/api/3/action/package_search",
        operationId: "searchDatasets",
        summary: "Search datasets",
        tags: ["catalog", "ukraine"],
        params: [
          p("q", "string", "budget", { required: true, description: "Search words" }),
          p("rows", "integer", 3, { required: true, description: "Datasets to return" }),
        ],
      },
    ],
  },
  {
    slug: "au-western-australia-data",
    name: "Western Australia Data Catalogue",
    description: "Search Western Australian government datasets.",
    category: "data",
    homepage: "https://catalogue.data.wa.gov.au/",
    baseUrl: "https://catalogue.data.wa.gov.au",
    ops: [
      {
        path: "/api/3/action/package_search",
        operationId: "searchDatasets",
        summary: "Search datasets",
        tags: ["catalog", "australia"],
        params: [
          p("q", "string", "housing", { required: true, description: "Search words" }),
          p("rows", "integer", 3, { required: true, description: "Datasets to return" }),
        ],
      },
    ],
  },
];
