import { p } from "./curated-p.js";
import type { CuratedSite } from "./curated.js";

/**
 * Free, keyless public JSON APIs for accounting-firm workflows (bookkeeping, audit, tax, payroll, outsourced finance):
 * client onboarding and register checks, official exchange rates and price indices for period-end work, tax parameters and
 * legislation, payroll calendars and address/bank reference data, grants and procurement evidence for audit, and code lists.
 * Every operation was checked by hand (robots.txt, HTTP 200, JSON) with the example values below.
 */
export const ACCOUNTING: CuratedSite[] = [
  {
    slug: "brasilapi-finance",
    name: "BrasilAPI",
    description: "Brazilian reference data in one place: company records by CNPJ, the list of banks and their codes, national holidays, official interest rates (Selic, CDI, IPCA), Central Bank exchange rates for a date and NCM goods codes.",
    category: "business",
    homepage: "https://brasilapi.com.br/docs",
    baseUrl: "https://brasilapi.com.br",
    ops: [
      {
        path: "/api/cnpj/v1/{cnpj}",
        operationId: "getCompanyByCnpj",
        summary: "Look up a Brazilian company by CNPJ",
        tags: ["companies"],
        params: [
          p("cnpj", "string", "00000000000191", { in: "path", description: "14-digit CNPJ, digits only" }),
        ],
      },
      {
        path: "/api/banks/v1/{code}",
        operationId: "getBankByCode",
        summary: "Look up a Brazilian bank by its clearing code",
        tags: ["banks"],
        params: [
          p("code", "integer", 1, { in: "path", description: "Bank code (COMPE), e.g. 1 for Banco do Brasil" }),
        ],
      },
      {
        path: "/api/feriados/v1/{year}",
        operationId: "listHolidays",
        summary: "List Brazilian national holidays for a year",
        tags: ["holidays"],
        params: [
          p("year", "integer", 2026, { in: "path", description: "Year" }),
        ],
      },
      {
        path: "/api/cambio/v1/cotacao/{currency}/{date}",
        operationId: "getExchangeRate",
        summary: "Central Bank (PTAX) exchange rate against the real on a date",
        tags: ["fx"],
        params: [
          p("currency", "string", "USD", { in: "path", description: "Currency code" }),
          p("date", "string", "2024-01-02", { in: "path", description: "Date as YYYY-MM-DD (business day)" }),
        ],
      },
      {
        path: "/api/ncm/v1",
        operationId: "searchNcmCodes",
        summary: "Search NCM goods classification codes",
        tags: ["tariff"],
        params: [
          p("search", "string", "cobre", { required: true, description: "Word or code to search for" }),
        ],
      },
    ],
  },
  {
    slug: "cnpja-open",
    name: "CNPJá Open",
    description: "Free lookup of Brazilian companies by CNPJ (status, partners, activities, address) and of postal codes (CEP).",
    category: "business",
    homepage: "https://cnpja.com/api/open",
    baseUrl: "https://open.cnpja.com",
    ops: [
      {
        path: "/office/{cnpj}",
        operationId: "getOffice",
        summary: "Look up a Brazilian company establishment by CNPJ",
        tags: ["companies"],
        params: [
          p("cnpj", "string", "33000167000101", { in: "path", description: "14-digit CNPJ, digits only" }),
        ],
      },
      {
        path: "/zip/{cep}",
        operationId: "getZip",
        summary: "Look up a Brazilian postal code (CEP)",
        tags: ["address"],
        params: [
          p("cep", "string", "01001000", { in: "path", description: "8-digit CEP, digits only" }),
        ],
      },
    ],
  },
  {
    slug: "cnpj-ws-publica",
    name: "CNPJ.ws Public API",
    description: "Brazilian federal company register: full record for a CNPJ including legal nature, share capital, partners and state tax registrations.",
    category: "business",
    homepage: "https://www.cnpj.ws/docs/api-publica/consultando-cnpj",
    baseUrl: "https://publica.cnpj.ws",
    ops: [
      {
        path: "/cnpj/{cnpj}",
        operationId: "getCnpj",
        summary: "Look up a Brazilian company by CNPJ",
        tags: ["companies"],
        params: [
          p("cnpj", "string", "33000167000101", { in: "path", description: "14-digit CNPJ, digits only" }),
        ],
      },
    ],
  },
  {
    slug: "slovak-rpo",
    name: "Slovak Register of Legal Entities (RPO)",
    description: "Official Slovak register of legal entities and entrepreneurs: search by name or company number (IČO) and read the full record with addresses, legal form, activities and statutory bodies.",
    category: "government",
    homepage: "https://susrrpo.docs.apiary.io/",
    baseUrl: "https://api.statistics.sk",
    ops: [
      {
        path: "/rpo/v1/search",
        operationId: "searchEntitiesByNumber",
        summary: "Find a Slovak legal entity by company number",
        tags: ["companies"],
        params: [
          p("identifier", "string", "35829052", { required: true, description: "Company number (IČO), 8 digits" }),
          p("onlyActive", "boolean", true, { description: "Only entities that still exist" }),
        ],
      },
      {
        path: "/rpo/v1/search",
        operationId: "searchEntitiesByName",
        summary: "Search Slovak legal entities by name",
        tags: ["companies"],
        params: [
          p("fullName", "string", "Slovnaft", { required: true, description: "Name or part of it" }),
          p("onlyActive", "boolean", true, { description: "Only entities that still exist" }),
        ],
      },
      {
        path: "/rpo/v1/entity/{id}",
        operationId: "getEntity",
        summary: "Get the full record of a Slovak legal entity",
        tags: ["companies"],
        params: [
          p("id", "integer", 994963, { in: "path", description: "Internal register id, from the search results" }),
        ],
      },
    ],
  },
  {
    slug: "slovak-rpvs",
    name: "Slovak Register of Public Sector Partners",
    description: "Slovakia's register of companies that do business with the state and their beneficial owners: read partner records and beneficial owner records.",
    category: "government",
    homepage: "https://rpvs.gov.sk/opendatav2/swagger/index.html",
    baseUrl: "https://rpvs.gov.sk",
    ops: [
      {
        path: "/opendatav2/PartneriVerejnehoSektora",
        operationId: "listPartners",
        summary: "List registered public sector partners",
        tags: ["ownership"],
        params: [],
      },
      {
        path: "/opendatav2/PartneriVerejnehoSektora/{id}",
        operationId: "getPartner",
        summary: "Get one public sector partner record",
        tags: ["ownership"],
        params: [
          p("id", "integer", 1, { in: "path", description: "Record id" }),
        ],
      },
      {
        path: "/opendatav2/KonecniUzivateliaVyhod/{id}",
        operationId: "getBeneficialOwner",
        summary: "Get one beneficial owner record",
        tags: ["ownership"],
        params: [
          p("id", "integer", 2, { in: "path", description: "Record id" }),
        ],
      },
    ],
  },
  {
    slug: "canada-federal-corporations",
    name: "Corporations Canada",
    description: "Federal corporation records from Corporations Canada: status, registered address, business number, annual return filings and history for a corporation number.",
    category: "government",
    homepage: "https://ised-isde.canada.ca/site/corporations-canada/en/accessing-federal-corporation-json-datasets",
    baseUrl: "https://ised-isde.canada.ca",
    ops: [
      {
        path: "/cc/lgcy/api/corporations/{id}.json",
        operationId: "getCorporation",
        summary: "Look up a Canadian federal corporation by number",
        tags: ["companies"],
        params: [
          p("id", "string", "4264304", { in: "path", description: "Corporation number" }),
          p("lang", "string", "eng", { required: true, description: "eng or fra" }),
        ],
      },
    ],
  },
  {
    slug: "latvia-open-data",
    name: "Latvian Open Data (Enterprise Register)",
    description: "Latvia's open data portal. Search the Enterprise Register of companies by name or registration number, and find other official datasets such as the insolvency register.",
    category: "government",
    homepage: "https://data.gov.lv/eng/development",
    baseUrl: "https://data.gov.lv",
    ops: [
      {
        path: "/dati/lv/api/3/action/datastore_search",
        operationId: "searchEnterpriseRegister",
        summary: "Search the Latvian Enterprise Register",
        tags: ["companies"],
        params: [
          p("resource_id", "string", "25e80bf3-f107-4ab4-89ef-251b5b9374e9", { required: true, description: "Table id; this one is the register of companies" }),
          p("q", "string", "Latvijas", { required: true, description: "Name or registration number" }),
          p("limit", "integer", 3, { description: "Rows to return" }),
        ],
      },
      {
        path: "/dati/lv/api/3/action/package_search",
        operationId: "searchDatasets",
        summary: "Search Latvian government datasets",
        tags: ["datasets"],
        params: [
          p("q", "string", "maksatnespejas", { required: true, description: "Search words (Latvian)" }),
          p("rows", "integer", 3, { description: "Results to return" }),
        ],
      },
    ],
  },
  {
    slug: "cyprus-company-register",
    name: "Cyprus Open Data (Company Register)",
    description: "Search the Cyprus Registrar of Companies list: organisation name, registration number, type, status and registration date.",
    category: "government",
    homepage: "https://www.data.gov.cy/",
    baseUrl: "https://www.data.gov.cy",
    ops: [
      {
        path: "/api/action/datastore/search.json",
        operationId: "searchCompanies",
        summary: "Search Cyprus registered companies",
        tags: ["companies"],
        params: [
          p("resource_id", "string", "b48bf3b6-51f2-4368-8eaa-63d61836aaa9", { required: true, description: "Table id of the company register" }),
          p("q", "string", "bank", { required: true, description: "Name or registration number" }),
          p("limit", "integer", 3, { description: "Rows to return" }),
        ],
      },
    ],
  },
  {
    slug: "find-that-charity",
    name: "Find that Charity",
    description: "UK charities and other nonprofit organisations in one index: look up a charity or company by number, get a charity's latest income and spending, and find organisations by name.",
    category: "business",
    homepage: "https://findthatcharity.uk/api/v1/docs",
    baseUrl: "https://findthatcharity.uk",
    ops: [
      {
        path: "/api/v1/charities/{charity_id}",
        operationId: "getCharity",
        summary: "Look up a UK charity",
        tags: ["charities"],
        params: [
          p("charity_id", "string", "GB-CHC-202918", { in: "path", description: "Org id: GB-CHC-<number> (England & Wales), GB-SC-<number> (Scotland), GB-NIC-<number> (N. Ireland)" }),
        ],
      },
      {
        path: "/api/v1/charities/{charity_id}/financial/latest",
        operationId: "getCharityLatestFinancials",
        summary: "Latest reported income and spending of a UK charity",
        tags: ["charities", "financials"],
        params: [
          p("charity_id", "string", "GB-CHC-202918", { in: "path", description: "Charity org id" }),
        ],
      },
      {
        path: "/api/v1/companies/{company_number}",
        operationId: "getCompany",
        summary: "Look up a UK company by Companies House number",
        tags: ["companies"],
        params: [
          p("company_number", "string", "00445790", { in: "path", description: "8-character company number" }),
        ],
      },
      {
        path: "/api/v1/organisations/{organisation_id}",
        operationId: "getOrganisation",
        summary: "Look up any UK nonprofit organisation by org id",
        tags: ["organisations"],
        params: [
          p("organisation_id", "string", "GB-CHC-202918", { in: "path", description: "Org id such as GB-CHC-202918 or GB-COH-00445790" }),
        ],
      },
      {
        path: "/api/v1/reconcile/suggest/entity",
        operationId: "suggestOrganisations",
        summary: "Find organisations by the start of their name",
        tags: ["search"],
        params: [
          p("prefix", "string", "oxfam", { required: true, description: "Start of the name" }),
        ],
      },
    ],
  },
  {
    slug: "finra-brokercheck",
    name: "FINRA BrokerCheck",
    description: "Check US brokerage firms and individual brokers: registration status, addresses, licences and disclosure flags.",
    category: "finance",
    homepage: "https://brokercheck.finra.org/",
    baseUrl: "https://api.brokercheck.finra.org",
    ops: [
      {
        path: "/search/firm",
        operationId: "searchFirms",
        summary: "Search US brokerage firms by name",
        tags: ["firms"],
        params: [
          p("query", "string", "goldman", { required: true, description: "Firm name or CRD number" }),
          p("nrows", "integer", 3, { description: "Results to return" }),
        ],
      },
      {
        path: "/search/firm/{crd}",
        operationId: "getFirm",
        summary: "Get a brokerage firm's record by CRD number",
        tags: ["firms"],
        params: [
          p("crd", "string", "361", { in: "path", description: "Firm CRD number" }),
        ],
      },
      {
        path: "/search/individual",
        operationId: "searchIndividuals",
        summary: "Search individual brokers by name",
        tags: ["individuals"],
        params: [
          p("query", "string", "smith", { required: true, description: "Name or CRD number" }),
          p("nrows", "integer", 3, { description: "Results to return" }),
        ],
      },
      {
        path: "/search/individual/{crd}",
        operationId: "getIndividual",
        summary: "Get an individual broker's record by CRD number",
        tags: ["individuals"],
        params: [
          p("crd", "string", "1327992", { in: "path", description: "Individual CRD number" }),
        ],
      },
    ],
  },
  {
    slug: "sec-adviser-info",
    name: "Investment Adviser Public Disclosure",
    description: "Check US registered investment adviser firms and their representatives: registration status, addresses and disclosure flags.",
    category: "finance",
    homepage: "https://adviserinfo.sec.gov/",
    baseUrl: "https://api.adviserinfo.sec.gov",
    ops: [
      {
        path: "/search/firm",
        operationId: "searchAdviserFirms",
        summary: "Search investment adviser firms by name",
        tags: ["firms"],
        params: [
          p("query", "string", "vanguard", { required: true, description: "Firm name or CRD number" }),
          p("nrows", "integer", 3, { description: "Results to return" }),
        ],
      },
      {
        path: "/search/firm/{crd}",
        operationId: "getAdviserFirm",
        summary: "Get an adviser firm's record by CRD number",
        tags: ["firms"],
        params: [
          p("crd", "string", "105958", { in: "path", description: "Firm CRD number" }),
        ],
      },
      {
        path: "/search/individual",
        operationId: "searchAdviserIndividuals",
        summary: "Search individual adviser representatives",
        tags: ["individuals"],
        params: [
          p("query", "string", "smith", { required: true, description: "Name or CRD number" }),
          p("nrows", "integer", 3, { description: "Results to return" }),
        ],
      },
    ],
  },
  {
    slug: "peru-ruc-sunat",
    name: "APIs.net.pe (SUNAT)",
    description: "Peruvian tax authority data: the official SUNAT exchange rate for a date and taxpayer details by RUC number.",
    category: "finance",
    homepage: "https://apis.net.pe/",
    baseUrl: "https://api.apis.net.pe",
    ops: [
      {
        path: "/v1/tipo-cambio-sunat",
        operationId: "getSunatExchangeRate",
        summary: "SUNAT official USD/PEN exchange rate for a date",
        tags: ["fx"],
        params: [
          p("fecha", "string", "2024-01-02", { required: true, description: "Date as YYYY-MM-DD" }),
        ],
      },
      {
        path: "/v1/ruc",
        operationId: "getRuc",
        summary: "Look up a Peruvian taxpayer by RUC",
        tags: ["companies"],
        params: [
          p("numero", "string", "20100047218", { required: true, description: "11-digit RUC" }),
        ],
      },
    ],
  },
  {
    slug: "cbsa-exchange-rates",
    name: "Canada Border Services Agency Exchange Rates",
    description: "The exchange rates Canadian customs uses to convert foreign invoices to Canadian dollars, for every currency, valid today.",
    category: "finance",
    homepage: "https://www.cbsa-asfc.gc.ca/eservices/api/er-tc-api-eng.html",
    baseUrl: "https://bcd-api-dca-ipa.cbsa-asfc.cloud-nuage.canada.ca",
    ops: [
      {
        path: "/exchange-rate-lambda/exchange-rates",
        operationId: "listCustomsExchangeRates",
        summary: "Current customs exchange rates to CAD",
        tags: ["fx", "customs"],
        params: [],
      },
    ],
  },
  {
    slug: "exchangerate-api-open",
    name: "ExchangeRate-API Open Rates",
    description: "Latest daily exchange rates from one base currency to about 160 others.",
    category: "finance",
    homepage: "https://www.exchangerate-api.com/docs/free",
    baseUrl: "https://api.exchangerate-api.com",
    ops: [
      {
        path: "/v4/latest/{base}",
        operationId: "getLatestRates",
        summary: "Latest exchange rates for a base currency",
        tags: ["fx"],
        params: [
          p("base", "string", "EUR", { in: "path", description: "Three-letter currency code" }),
        ],
      },
    ],
  },
  {
    slug: "openexchangerates-currencies",
    name: "Open Exchange Rates Currency List",
    description: "The list of currency codes and their full names, for labelling ledgers and reports.",
    category: "finance",
    homepage: "https://docs.openexchangerates.org/reference/currencies-json",
    baseUrl: "https://openexchangerates.org",
    ops: [
      {
        path: "/api/currencies.json",
        operationId: "listCurrencies",
        summary: "List currency codes and names",
        tags: ["fx", "reference"],
        params: [],
      },
    ],
  },
  {
    slug: "mindicador-chile",
    name: "Mindicador Chile",
    description: "Chilean daily economic indicators used in accounting and contracts: UF, UTM, dollar and euro rates, CPI and the policy rate, today or on a past date.",
    category: "finance",
    homepage: "https://mindicador.cl/",
    baseUrl: "https://mindicador.cl",
    ops: [
      {
        path: "/api",
        operationId: "getTodayIndicators",
        summary: "Today's values of all Chilean indicators",
        tags: ["indicators"],
        params: [],
      },
      {
        path: "/api/{indicator}",
        operationId: "getIndicatorRecent",
        summary: "Last month of values for one indicator",
        tags: ["indicators"],
        params: [
          p("indicator", "string", "dolar", { in: "path", description: "uf, utm, dolar, euro, ipc, tpm, ivp, imacec, bitcoin" }),
        ],
      },
      {
        path: "/api/{indicator}/{date}",
        operationId: "getIndicatorOnDate",
        summary: "Value of an indicator on a date, or all values in a year",
        tags: ["indicators"],
        params: [
          p("indicator", "string", "uf", { in: "path", description: "uf, utm, dolar, euro, ipc, tpm" }),
          p("date", "string", "02-01-2024", { in: "path", description: "Date as DD-MM-YYYY, or a year such as 2024" }),
        ],
      },
    ],
  },
  {
    slug: "argentina-datos",
    name: "ArgentinaDatos",
    description: "Argentine reference data: monthly inflation, the UVA index, fixed-term deposit rates by bank and public holidays.",
    category: "finance",
    homepage: "https://argentinadatos.com/docs/",
    baseUrl: "https://api.argentinadatos.com",
    ops: [
      {
        path: "/v1/finanzas/indices/inflacion",
        operationId: "getMonthlyInflation",
        summary: "Monthly inflation in Argentina since 1943",
        tags: ["inflation"],
        params: [],
      },
      {
        path: "/v1/finanzas/indices/uva",
        operationId: "getUvaIndex",
        summary: "Daily UVA index values",
        tags: ["indices"],
        params: [],
      },
      {
        path: "/v1/finanzas/tasas/plazoFijo",
        operationId: "getDepositRates",
        summary: "Fixed-term deposit rates by bank",
        tags: ["rates"],
        params: [],
      },
      {
        path: "/v1/feriados/{year}",
        operationId: "listHolidays",
        summary: "Argentine public holidays for a year",
        tags: ["holidays"],
        params: [
          p("year", "integer", 2026, { in: "path", description: "Year" }),
        ],
      },
    ],
  },
  {
    slug: "argentina-series-tiempo",
    name: "Argentina Time Series API",
    description: "Official Argentine government time series: fetch a series by id (exchange rate, consumer prices, wages) or search the catalogue.",
    category: "government",
    homepage: "https://datosgobar.github.io/series-tiempo-ar-api/",
    baseUrl: "https://apis.datos.gob.ar",
    ops: [
      {
        path: "/series/api/series/",
        operationId: "getSeries",
        summary: "Get values of one or more time series",
        tags: ["series"],
        params: [
          p("ids", "string", "168.1_T_CAMBIOR_D_0_0_26", { required: true, description: "Series id(s), comma-separated; this one is the official exchange rate" }),
          p("limit", "integer", 5, { description: "Values to return" }),
          p("sort", "string", "desc", { description: "asc or desc by date" }),
          p("format", "string", "json", { required: true, description: "Response format" }),
        ],
      },
      {
        path: "/series/api/search/",
        operationId: "searchSeries",
        summary: "Search the catalogue of time series",
        tags: ["series", "search"],
        params: [
          p("q", "string", "ipc", { required: true, description: "Search words" }),
          p("limit", "integer", 3, { description: "Results to return" }),
        ],
      },
    ],
  },
  {
    slug: "ibge-sidra",
    name: "IBGE SIDRA",
    description: "Brazilian official statistics tables. Read the IPCA consumer price index (index number and monthly change) for a month.",
    category: "data",
    homepage: "https://apisidra.ibge.gov.br/home/ajuda",
    baseUrl: "https://apisidra.ibge.gov.br",
    ops: [
      {
        path: "/values/t/1737/n1/all/v/{variable}/p/{period}",
        operationId: "getIpca",
        summary: "IPCA consumer price index for Brazil",
        tags: ["inflation"],
        params: [
          p("variable", "string", "63", { in: "path", description: "63 = monthly % change, 2266 = index number, 2265 = 12-month % change" }),
          p("period", "string", "202401", { in: "path", description: "Month as YYYYMM" }),
        ],
      },
    ],
  },
  {
    slug: "bank-of-israel",
    name: "Bank of Israel Series",
    description: "Official Bank of Israel representative exchange rates of the shekel for a date range.",
    category: "finance",
    homepage: "https://www.boi.org.il/en/economic-roles/statistics/",
    baseUrl: "https://edge.boi.gov.il",
    ops: [
      {
        path: "/FusionEdgeServer/sdmx/v2/data/dataflow/BOI.STATISTICS/EXR/1.0/{series}",
        operationId: "getExchangeRateSeries",
        summary: "Representative shekel exchange rate for a currency",
        tags: ["fx"],
        params: [
          p("series", "string", "RER_USD_ILS", { in: "path", description: "Series code, RER_<CUR>_ILS, e.g. RER_EUR_ILS" }),
          p("format", "string", "sdmx-json", { required: true, description: "Response format" }),
          p("startperiod", "string", "2024-01-02", { required: true, description: "First date YYYY-MM-DD" }),
          p("endperiod", "string", "2024-01-05", { required: true, description: "Last date YYYY-MM-DD" }),
        ],
      },
    ],
  },
  {
    slug: "israel-cbs-price-indices",
    name: "Israel CBS Price Indices",
    description: "Israel's Central Bureau of Statistics price indices: read the consumer price index and uplift an amount between two dates for indexation clauses.",
    category: "government",
    homepage: "https://www.cbs.gov.il/en/Pages/Api-interface.aspx",
    baseUrl: "https://api.cbs.gov.il",
    ops: [
      {
        path: "/index/data/price",
        operationId: "getPriceIndex",
        summary: "Recent values of a price index",
        tags: ["inflation"],
        params: [
          p("id", "integer", 120010, { required: true, description: "Index code; 120010 is the general consumer price index" }),
          p("format", "string", "json", { required: true, description: "Response format" }),
          p("download", "boolean", false, { required: true, description: "Keep false to get JSON in the response" }),
          p("last", "integer", 3, { description: "Number of latest months" }),
          p("lang", "string", "en", { description: "en or he" }),
        ],
      },
      {
        path: "/index/data/calculator/{id}",
        operationId: "calculateIndexation",
        summary: "Uplift an amount by a price index between two dates",
        tags: ["inflation", "calculator"],
        params: [
          p("id", "integer", 120010, { in: "path", description: "Index code" }),
          p("value", "number", 100, { required: true, description: "Amount to uplift" }),
          p("date", "string", "01-01-2020", { required: true, description: "Start date DD-MM-YYYY" }),
          p("toDate", "string", "01-01-2024", { required: true, description: "End date DD-MM-YYYY" }),
          p("format", "string", "json", { required: true, description: "Response format" }),
          p("download", "boolean", false, { required: true, description: "Keep false" }),
        ],
      },
    ],
  },
  {
    slug: "india-mospi",
    name: "India MoSPI Statistics",
    description: "Indian official statistics: the consumer price index and wholesale price index by month, for indexation and inflation adjustments.",
    category: "government",
    homepage: "https://www.mospi.gov.in/",
    baseUrl: "https://api.mospi.gov.in",
    ops: [
      {
        path: "/api/cpi/getCPIIndex",
        operationId: "getCpiIndex",
        summary: "Indian consumer price index and inflation",
        tags: ["inflation"],
        params: [
          p("base_year", "string", "2012", { required: true, description: "Base year" }),
          p("series", "string", "Current", { required: true, description: "Series: Current or Back" }),
          p("year", "integer", 2024, { description: "Year" }),
          p("month_code", "integer", 1, { description: "Month 1-12" }),
          p("state_code", "integer", 99, { description: "State code; 99 = All India" }),
          p("group_code", "integer", 0, { description: "Group; 0 = General" }),
          p("sector_code", "integer", 3, { description: "1 rural, 2 urban, 3 combined" }),
          p("Format", "string", "JSON", { required: true, description: "Response format" }),
          p("limit", "integer", 3, { description: "Rows to return" }),
        ],
      },
      {
        path: "/api/wpi/getWpiRecords",
        operationId: "getWpiRecords",
        summary: "Indian wholesale price index by item",
        tags: ["inflation"],
        params: [
          p("year", "integer", 2024, { description: "Year" }),
          p("month_code", "integer", 1, { description: "Month 1-12" }),
          p("Format", "string", "JSON", { required: true, description: "Response format" }),
          p("limit", "integer", 3, { description: "Rows to return" }),
        ],
      },
    ],
  },
  {
    slug: "malaysia-open-data",
    name: "Malaysia Open Data (data.gov.my)",
    description: "Malaysian official data tables: daily exchange rates of the ringgit, the consumer price index and many more.",
    category: "government",
    homepage: "https://developer.data.gov.my/",
    baseUrl: "https://api.data.gov.my",
    ops: [
      {
        path: "/data-catalogue/",
        operationId: "getDataset",
        summary: "Read rows of a Malaysian official dataset",
        tags: ["data"],
        params: [
          p("id", "string", "exchangerates", { required: true, description: "Dataset id, e.g. exchangerates, cpi_headline" }),
          p("limit", "integer", 3, { required: true, description: "Rows to return" }),
          p("sort", "string", "-date", { description: "Column to sort by; prefix - for newest first" }),
        ],
      },
    ],
  },
  {
    slug: "ons-time-series",
    name: "UK Office for National Statistics Time Series",
    description: "UK official time series as JSON: CPI, CPIH, RPI, average weekly earnings, GDP. Full yearly, quarterly and monthly history for indexation and uplift calculations.",
    category: "government",
    homepage: "https://www.ons.gov.uk/timeseriestool",
    baseUrl: "https://www.ons.gov.uk",
    ops: [
      {
        path: "/economy/inflationandpriceindices/timeseries/{cdid}/{dataset}/data",
        operationId: "getPriceSeries",
        summary: "UK inflation and price index series",
        tags: ["inflation"],
        params: [
          p("cdid", "string", "d7bt", { in: "path", description: "Series id: d7bt CPI index, d7g7 CPI annual rate, chaw RPI index, l522 CPIH index" }),
          p("dataset", "string", "mm23", { in: "path", description: "Dataset id; mm23 for consumer prices" }),
        ],
      },
      {
        path: "/employmentandlabourmarket/peopleinwork/earningsandworkinghours/timeseries/{cdid}/{dataset}/data",
        operationId: "getEarningsSeries",
        summary: "UK earnings series",
        tags: ["earnings"],
        params: [
          p("cdid", "string", "kab9", { in: "path", description: "Series id; kab9 is average weekly earnings, whole economy" }),
          p("dataset", "string", "emp", { in: "path", description: "Dataset id" }),
        ],
      },
      {
        path: "/economy/grossdomesticproductgdp/timeseries/{cdid}/{dataset}/data",
        operationId: "getGdpSeries",
        summary: "UK GDP series",
        tags: ["gdp"],
        params: [
          p("cdid", "string", "ihyq", { in: "path", description: "Series id; ihyq is quarterly GDP growth" }),
          p("dataset", "string", "qna", { in: "path", description: "Dataset id" }),
        ],
      },
    ],
  },
  {
    slug: "banco-de-portugal-bpstat",
    name: "Banco de Portugal BPstat",
    description: "Bank of Portugal statistics: browse statistical domains, find a series and read its latest observations (interest rates, exchange rates, balance sheet data).",
    category: "finance",
    homepage: "https://bpstat.bportugal.pt/data/docs",
    baseUrl: "https://bpstat.bportugal.pt",
    ops: [
      {
        path: "/data/v1/domains/",
        operationId: "listDomains",
        summary: "List statistical domains",
        tags: ["series"],
        params: [
          p("lang", "string", "EN", { required: true, description: "EN or PT" }),
        ],
      },
      {
        path: "/data/v1/series/",
        operationId: "getSeriesInfo",
        summary: "Describe one or more series",
        tags: ["series"],
        params: [
          p("series_ids", "string", "12559649", { required: true, description: "Series id(s), comma-separated" }),
          p("lang", "string", "EN", { required: true, description: "EN or PT" }),
        ],
      },
      {
        path: "/data/v1/domains/{domain_id}/datasets/{dataset_id}/",
        operationId: "getObservations",
        summary: "Read observations of series in a dataset",
        tags: ["series"],
        params: [
          p("domain_id", "integer", 19, { in: "path", description: "Domain id, from the series description" }),
          p("dataset_id", "string", "d5bf6198a39f1e77b0d14dda97103de0", { in: "path", description: "Dataset id, from the series description" }),
          p("series_ids", "string", "12559649", { required: true, description: "Series id(s)" }),
          p("obs_last_n", "integer", 3, { description: "Number of latest observations" }),
          p("lang", "string", "EN", { required: true, description: "EN or PT" }),
        ],
      },
    ],
  },
  {
    slug: "poland-bdl",
    name: "Statistics Poland Local Data Bank",
    description: "Polish official statistics (GUS): browse subject areas and read values of a variable, such as average wages, for Poland by year.",
    category: "government",
    homepage: "https://api.stat.gov.pl/Home/BdlApi?lang=en",
    baseUrl: "https://bdl.stat.gov.pl",
    ops: [
      {
        path: "/api/v1/subjects",
        operationId: "listSubjects",
        summary: "List subject areas of the Local Data Bank",
        tags: ["statistics"],
        params: [
          p("format", "string", "json", { required: true, description: "Response format" }),
        ],
      },
      {
        path: "/api/v1/data/by-variable/{id}",
        operationId: "getVariableData",
        summary: "Values of one variable by year",
        tags: ["statistics"],
        params: [
          p("id", "integer", 64428, { in: "path", description: "Variable id; 64428 is average monthly gross wages" }),
          p("format", "string", "json", { required: true, description: "Response format" }),
        ],
      },
    ],
  },
  {
    slug: "mexico-dof",
    name: "Diario Oficial de la Federación (Mexico)",
    description: "Mexico's official gazette: the notices published on a date and the day's official indicators (FIX exchange rate, UDIS, TIIE rates) that companies must use.",
    category: "government",
    homepage: "https://sidof.segob.gob.mx/",
    baseUrl: "https://sidof.segob.gob.mx",
    ops: [
      {
        path: "/dof/sidof/indicadores/{date}",
        operationId: "getOfficialIndicators",
        summary: "Official exchange rate, UDIS and TIIE published on a date",
        tags: ["fx", "rates"],
        params: [
          p("date", "string", "02-01-2024", { in: "path", description: "Date as DD-MM-YYYY" }),
        ],
      },
      {
        path: "/dof/sidof/notas/{date}",
        operationId: "getGazetteNotices",
        summary: "Notices published in the official gazette on a date",
        tags: ["gazette"],
        params: [
          p("date", "string", "02-01-2024", { in: "path", description: "Date as DD-MM-YYYY" }),
        ],
      },
    ],
  },
  {
    slug: "openfisca-france",
    name: "OpenFisca France",
    description: "French tax and social security rules as data: the minimum wage (SMIC), social security ceiling, VAT rate and thousands of other legal parameters with their history.",
    category: "government",
    homepage: "https://api.fr.openfisca.org/latest/swagger",
    baseUrl: "https://api.fr.openfisca.org",
    ops: [
      {
        path: "/latest/parameter/{id}",
        operationId: "getParameter",
        summary: "Value history of a French tax or payroll parameter",
        tags: ["tax", "payroll"],
        params: [
          p("id", "string", "marche_travail.salaire_minimum.smic.smic_b_horaire", { in: "path", description: "Parameter id, e.g. marche_travail.salaire_minimum.smic.smic_b_mensuel, prelevements_sociaux.pss.plafond_securite_sociale_mensuel, taxation_indirecte.tva.taux_normal" }),
        ],
      },
      {
        path: "/latest/variable/{id}",
        operationId: "getVariable",
        summary: "Definition of a French tax-benefit variable",
        tags: ["tax"],
        params: [
          p("id", "string", "salaire_net", { in: "path", description: "Variable id" }),
        ],
      },
    ],
  },
  {
    slug: "skatteverket-tax-rates",
    name: "Skatteverket Municipal Tax Rates",
    description: "Swedish Tax Agency table of municipal, regional and church tax rates by municipality and parish, by year.",
    category: "government",
    homepage: "https://www.skatteverket.se/omoss/apierochoppnadata.html",
    baseUrl: "https://skatteverket.entryscape.net",
    ops: [
      {
        path: "/rowstore/dataset/c67b320b-ffee-4876-b073-dd9236cd2a99",
        operationId: "getMunicipalTaxRates",
        summary: "Swedish local tax rates for a municipality",
        tags: ["tax"],
        params: [
          p("kommun", "string", "STOCKHOLM", { required: true, description: "Municipality name in capitals" }),
          p("_limit", "integer", 3, { description: "Rows to return" }),
          p("_offset", "integer", 0, { description: "Rows to skip" }),
        ],
      },
    ],
  },
  {
    slug: "austria-ris",
    name: "Austrian Legal Information System (RIS)",
    description: "Search Austrian federal law and court decisions: consolidated statutes such as the VAT Act and rulings of the Supreme Administrative Court on tax matters.",
    category: "government",
    homepage: "https://data.bka.gv.at/ris/ogd/v2.6/Documents/Dokumentation_OGD-RIS_API.pdf",
    baseUrl: "https://data.bka.gv.at",
    ops: [
      {
        path: "/ris/api/v2.6/Bundesrecht",
        operationId: "searchFederalLaw",
        summary: "Search consolidated Austrian federal law",
        tags: ["law"],
        params: [
          p("Applikation", "string", "BrKons", { required: true, description: "BrKons = consolidated federal law" }),
          p("Titel", "string", "Umsatzsteuergesetz", { required: true, description: "Title of the law" }),
          p("DokumenteProSeite", "string", "Ten", { description: "Page size: Ten, Twenty, Fifty or OneHundred" }),
        ],
      },
      {
        path: "/ris/api/v2.6/Judikatur",
        operationId: "searchAdministrativeCourtDecisions",
        summary: "Search Supreme Administrative Court decisions",
        tags: ["law", "cases"],
        params: [
          p("Applikation", "string", "Vwgh", { required: true, description: "Vwgh = Supreme Administrative Court" }),
          p("Suchworte", "string", "Vorsteuer", { required: true, description: "Search words" }),
          p("DokumenteProSeite", "string", "Ten", { description: "Page size: Ten, Twenty, Fifty or OneHundred" }),
        ],
      },
    ],
  },
  {
    slug: "riksdagen-open-data",
    name: "Swedish Parliament Open Data",
    description: "Search documents of the Swedish Parliament, including the Swedish Code of Statutes (tax and accounting laws), bills and committee reports.",
    category: "government",
    homepage: "https://www.riksdagen.se/sv/dokument-och-lagar/riksdagens-oppna-data/",
    baseUrl: "https://data.riksdagen.se",
    ops: [
      {
        path: "/dokumentlista/",
        operationId: "searchDocuments",
        summary: "Search Swedish parliamentary documents and statutes",
        tags: ["law"],
        params: [
          p("sok", "string", "skatt", { required: true, description: "Search words" }),
          p("doktyp", "string", "sfs", { description: "Document type; sfs = statutes, prop = government bills" }),
          p("utformat", "string", "json", { required: true, description: "Response format" }),
          p("sz", "integer", 3, { description: "Results per page" }),
          p("p", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "oireachtas-api",
    name: "Houses of the Oireachtas",
    description: "Irish parliament data: bills and acts with status, year and links to the text, for tracking Finance Acts and other legislation.",
    category: "government",
    homepage: "https://api.oireachtas.ie/",
    baseUrl: "https://api.oireachtas.ie",
    ops: [
      {
        path: "/v1/legislation",
        operationId: "listLegislation",
        summary: "List Irish bills and acts",
        tags: ["law"],
        params: [
          p("limit", "integer", 3, { description: "Results to return" }),
          p("bill_status", "string", "Enacted", { description: "Status filter, e.g. Enacted, Current" }),
          p("bill_year", "integer", 2024, { description: "Year the bill was introduced" }),
        ],
      },
    ],
  },
  {
    slug: "uk-parliament-bills",
    name: "UK Parliament Bills",
    description: "Bills before the UK Parliament: search by words such as 'finance' and read a bill's title, sponsors and current stage.",
    category: "government",
    homepage: "https://bills-api.parliament.uk/index.html",
    baseUrl: "https://bills-api.parliament.uk",
    ops: [
      {
        path: "/api/v1/Bills",
        operationId: "searchBills",
        summary: "Search UK bills",
        tags: ["law"],
        params: [
          p("SearchTerm", "string", "finance", { required: true, description: "Search words" }),
          p("Take", "integer", 3, { description: "Results to return" }),
          p("Skip", "integer", 0, { description: "Results to skip" }),
        ],
      },
      {
        path: "/api/v1/Bills/{billId}",
        operationId: "getBill",
        summary: "Get one UK bill",
        tags: ["law"],
        params: [
          p("billId", "integer", 3880, { in: "path", description: "Bill id from the search" }),
        ],
      },
    ],
  },
  {
    slug: "uk-statutory-instruments",
    name: "UK Parliament Statutory Instruments",
    description: "Statutory instruments laid before the UK Parliament, such as tax and accounting regulations: search by name and see procedure and laying dates.",
    category: "government",
    homepage: "https://statutoryinstruments-api.parliament.uk/index.html",
    baseUrl: "https://statutoryinstruments-api.parliament.uk",
    ops: [
      {
        path: "/api/v2/StatutoryInstrument",
        operationId: "searchStatutoryInstruments",
        summary: "Search UK statutory instruments by name",
        tags: ["law"],
        params: [
          p("Name", "string", "tax", { required: true, description: "Words in the instrument's name" }),
          p("Take", "integer", 3, { description: "Results to return" }),
          p("Skip", "integer", 0, { description: "Results to skip" }),
        ],
      },
    ],
  },
  {
    slug: "poland-sejm-eli",
    name: "Polish Legal Acts (Sejm ELI)",
    description: "Polish Journal of Laws: search acts by title, read an act's status and dates, and see which acts it amends or is based on.",
    category: "government",
    homepage: "https://api.sejm.gov.pl/eli_pl.html",
    baseUrl: "https://api.sejm.gov.pl",
    ops: [
      {
        path: "/eli/acts/search",
        operationId: "searchActs",
        summary: "Search Polish legal acts by title",
        tags: ["law"],
        params: [
          p("title", "string", "VAT", { required: true, description: "Words in the title" }),
          p("limit", "integer", 3, { description: "Results to return" }),
        ],
      },
      {
        path: "/eli/acts/DU/{year}/{position}",
        operationId: "getAct",
        summary: "Get one act from the Journal of Laws",
        tags: ["law"],
        params: [
          p("year", "integer", 2024, { in: "path", description: "Year of publication" }),
          p("position", "integer", 361, { in: "path", description: "Position number" }),
        ],
      },
      {
        path: "/eli/acts/DU/{year}/{position}/references",
        operationId: "getActReferences",
        summary: "Acts that an act refers to or changes",
        tags: ["law"],
        params: [
          p("year", "integer", 2024, { in: "path", description: "Year of publication" }),
          p("position", "integer", 361, { in: "path", description: "Position number" }),
        ],
      },
    ],
  },
  {
    slug: "uk-dbt-data-api",
    name: "UK Department for Business and Trade Data API",
    description: "Versioned UK trade and business datasets, including the UK tariff and large companies' payment practices reports: list datasets and their published versions.",
    category: "government",
    homepage: "https://data.api.trade.gov.uk/",
    baseUrl: "https://data.api.trade.gov.uk",
    ops: [
      {
        path: "/v1/datasets",
        operationId: "listDatasets",
        summary: "List published datasets",
        tags: ["datasets"],
        params: [
          p("format", "string", "json", { required: true, description: "Response format" }),
        ],
      },
      {
        path: "/v1/datasets/{dataset_id}/versions",
        operationId: "listDatasetVersions",
        summary: "List versions of a dataset",
        tags: ["datasets"],
        params: [
          p("dataset_id", "string", "uk-business-payment-practices", { in: "path", description: "Dataset id, e.g. uk-tariff-2021-01-01" }),
          p("format", "string", "json", { required: true, description: "Response format" }),
        ],
      },
    ],
  },
  {
    slug: "nager-date",
    name: "Nager.Date Public Holidays",
    description: "Public holidays for more than 100 countries by year, upcoming holidays and long weekends, for payroll calendars and payment-date planning.",
    category: "data",
    homepage: "https://date.nager.at/Api",
    baseUrl: "https://date.nager.at",
    ops: [
      {
        path: "/api/v3/PublicHolidays/{year}/{countryCode}",
        operationId: "getPublicHolidays",
        summary: "Public holidays of a country in a year",
        tags: ["holidays"],
        params: [
          p("year", "integer", 2026, { in: "path", description: "Year" }),
          p("countryCode", "string", "GB", { in: "path", description: "Two-letter country code" }),
        ],
      },
      {
        path: "/api/v3/NextPublicHolidays/{countryCode}",
        operationId: "getNextPublicHolidays",
        summary: "Upcoming public holidays of a country",
        tags: ["holidays"],
        params: [
          p("countryCode", "string", "DE", { in: "path", description: "Two-letter country code" }),
        ],
      },
      {
        path: "/api/v3/LongWeekend/{year}/{countryCode}",
        operationId: "getLongWeekends",
        summary: "Long weekends of a country in a year",
        tags: ["holidays"],
        params: [
          p("year", "integer", 2026, { in: "path", description: "Year" }),
          p("countryCode", "string", "GB", { in: "path", description: "Two-letter country code" }),
        ],
      },
      {
        path: "/api/v3/AvailableCountries",
        operationId: "listCountries",
        summary: "Countries covered",
        tags: ["reference"],
        params: [],
      },
    ],
  },
  {
    slug: "svenska-dagar-working-days",
    name: "Svenska Dagar",
    description: "Swedish calendar for payroll: for every day whether it is a working day, a public holiday or a bridge day, with week number and name day.",
    category: "data",
    homepage: "https://sholiday.faboul.se/",
    baseUrl: "https://sholiday.faboul.se",
    ops: [
      {
        path: "/dagar/v2.1/{year}/{month}",
        operationId: "getMonthDays",
        summary: "Swedish working days and holidays in a month",
        tags: ["holidays", "working-days"],
        params: [
          p("year", "integer", 2026, { in: "path", description: "Year" }),
          p("month", "integer", 12, { in: "path", description: "Month 1-12" }),
        ],
      },
      {
        path: "/dagar/v2.1/{year}",
        operationId: "getYearDays",
        summary: "Swedish working days and holidays in a year",
        tags: ["holidays", "working-days"],
        params: [
          p("year", "integer", 2026, { in: "path", description: "Year" }),
        ],
      },
    ],
  },
  {
    slug: "holidays-jp-calendar",
    name: "Holidays JP",
    description: "Japanese national holidays by year as a simple date-to-name list.",
    category: "data",
    homepage: "https://holidays-jp.github.io/",
    baseUrl: "https://holidays-jp.github.io",
    ops: [
      {
        path: "/api/v1/{year}/date.json",
        operationId: "getHolidaysForYear",
        summary: "Japanese national holidays in a year",
        tags: ["holidays"],
        params: [
          p("year", "integer", 2026, { in: "path", description: "Year" }),
        ],
      },
      {
        path: "/api/v1/date.json",
        operationId: "getHolidays",
        summary: "Japanese national holidays for last, this and next year",
        tags: ["holidays"],
        params: [],
      },
    ],
  },
  {
    slug: "hong-kong-public-holidays",
    name: "Hong Kong Public Holidays (1823)",
    description: "The Hong Kong government's official list of general holidays for recent and coming years.",
    category: "government",
    homepage: "https://data.gov.hk/en-data/dataset/hk-effo-statistic-cal",
    baseUrl: "https://www.1823.gov.hk",
    ops: [
      {
        path: "/common/ical/en.json",
        operationId: "listHolidays",
        summary: "Hong Kong public holidays",
        tags: ["holidays"],
        params: [],
      },
    ],
  },
  {
    slug: "boostr-chile-holidays",
    name: "Boostr Chile Holidays",
    description: "Chilean public holidays by year, flagged when the day is a mandatory non-working day.",
    category: "data",
    homepage: "https://docs.boostr.cl/reference/holidays",
    baseUrl: "https://api.boostr.cl",
    ops: [
      {
        path: "/holidays/{year}.json",
        operationId: "getHolidays",
        summary: "Chilean public holidays in a year",
        tags: ["holidays"],
        params: [
          p("year", "integer", 2026, { in: "path", description: "Year" }),
        ],
      },
    ],
  },
  {
    slug: "india-pin-code-lookup",
    name: "India Postal PIN Code",
    description: "Look up Indian post offices by PIN code or by name, with district and state, to check employee and supplier addresses.",
    category: "places",
    homepage: "http://www.postalpincode.in/Api-Details",
    baseUrl: "https://api.postalpincode.in",
    ops: [
      {
        path: "/pincode/{pincode}",
        operationId: "getByPincode",
        summary: "Post offices for an Indian PIN code",
        tags: ["address"],
        params: [
          p("pincode", "string", "110001", { in: "path", description: "6-digit PIN code" }),
        ],
      },
      {
        path: "/postoffice/{name}",
        operationId: "getByPostOfficeName",
        summary: "Find Indian post offices by name",
        tags: ["address"],
        params: [
          p("name", "string", "Connaught", { in: "path", description: "Post office or branch name" }),
        ],
      },
    ],
  },
  {
    slug: "geoapi-pt-postal-codes",
    name: "GEO API PT",
    description: "Portuguese postal codes and municipalities: full address details for a postal code and reference data for a municipality.",
    category: "places",
    homepage: "https://docs.geoapi.pt/",
    baseUrl: "https://json.geoapi.pt",
    ops: [
      {
        path: "/cp/{cp}",
        operationId: "getPostalCode",
        summary: "Look up a Portuguese postal code",
        tags: ["address"],
        params: [
          p("cp", "string", "1000-001", { in: "path", description: "Postal code as NNNN-NNN" }),
        ],
      },
    ],
  },
  {
    slug: "estonia-address-search",
    name: "Estonian Address Search (In-ADS)",
    description: "The Estonian Land Board's official address lookup: find and normalise an Estonian address.",
    category: "places",
    homepage: "https://inaadress.maaamet.ee/inaadress/juhend/",
    baseUrl: "https://inaadress.maaamet.ee",
    ops: [
      {
        path: "/inaadress/gazetteer",
        operationId: "searchAddress",
        summary: "Search Estonian addresses",
        tags: ["address"],
        params: [
          p("address", "string", "Tartu mnt 85", { required: true, description: "Address text" }),
          p("results", "integer", 3, { description: "Results to return" }),
        ],
      },
    ],
  },
  {
    slug: "six-swiss-bank-master",
    name: "SIX Swiss Bank Master",
    description: "The official list of Swiss and Liechtenstein banks with clearing number (IID), BIC, address and which payment schemes each takes part in.",
    category: "finance",
    homepage: "https://www.six-group.com/en/products-services/banking-services/interbank-clearing/online-services/download-bank-master.html",
    baseUrl: "https://api.six-group.com",
    ops: [
      {
        path: "/api/epcd/bankmaster/v3/bankmaster.json",
        operationId: "getBankMaster",
        summary: "Download the Swiss bank master list",
        tags: ["banks"],
        params: [],
      },
    ],
  },
  {
    slug: "paystack-banks",
    name: "Paystack Bank List",
    description: "Bank names and bank codes for Nigeria, Ghana, South Africa and Kenya, for setting up payee details.",
    category: "finance",
    homepage: "https://paystack.com/docs/api/miscellaneous/",
    baseUrl: "https://api.paystack.co",
    ops: [
      {
        path: "/bank",
        operationId: "listBanks",
        summary: "List banks and bank codes of a country",
        tags: ["banks"],
        params: [
          p("country", "string", "ghana", { required: true, description: "nigeria, ghana, south africa or kenya" }),
        ],
      },
      {
        path: "/country",
        operationId: "listCountries",
        summary: "Countries and currencies supported",
        tags: ["reference"],
        params: [],
      },
    ],
  },
  {
    slug: "threesixty-giving",
    name: "360Giving Grants",
    description: "UK grants data: for a charity or other organisation, list the grants it received or made, with funder, amount and date. Useful for checking grant income.",
    category: "business",
    homepage: "https://api.threesixtygiving.org/",
    baseUrl: "https://api.threesixtygiving.org",
    ops: [
      {
        path: "/api/v1/org/{org_id}/",
        operationId: "getOrganisation",
        summary: "Summary of an organisation's grants",
        tags: ["grants"],
        params: [
          p("org_id", "string", "GB-CHC-202918", { in: "path", description: "Org id, e.g. GB-CHC-<charity number> or GB-COH-<company number>" }),
        ],
      },
      {
        path: "/api/v1/org/{org_id}/grants_received/",
        operationId: "listGrantsReceived",
        summary: "Grants an organisation received",
        tags: ["grants"],
        params: [
          p("org_id", "string", "GB-CHC-202918", { in: "path", description: "Org id" }),
          p("limit", "integer", 3, { description: "Results to return" }),
          p("offset", "integer", 0, { description: "Results to skip" }),
        ],
      },
      {
        path: "/api/v1/org/{org_id}/grants_made/",
        operationId: "listGrantsMade",
        summary: "Grants an organisation made",
        tags: ["grants"],
        params: [
          p("org_id", "string", "GB-CHC-202918", { in: "path", description: "Org id" }),
          p("limit", "integer", 3, { description: "Results to return" }),
        ],
      },
    ],
  },
  {
    slug: "nsf-awards",
    name: "US National Science Foundation Awards",
    description: "NSF grant awards: search by keyword or recipient and read an award's amount, dates and recipient, for grant confirmations.",
    category: "government",
    homepage: "https://resources.research.gov/common/webapi/awardapisearch-v1.htm",
    baseUrl: "https://api.nsf.gov",
    ops: [
      {
        path: "/services/v1/awards.json",
        operationId: "searchAwards",
        summary: "Search NSF grant awards",
        tags: ["grants"],
        params: [
          p("keyword", "string", "accounting", { description: "Search words" }),
          p("rpp", "integer", 3, { description: "Results per page" }),
          p("offset", "integer", 1, { description: "First result, starting at 1" }),
        ],
      },
      {
        path: "/services/v1/awards/{id}.json",
        operationId: "getAward",
        summary: "Get one NSF award",
        tags: ["grants"],
        params: [
          p("id", "string", "2334628", { in: "path", description: "Award number" }),
        ],
      },
    ],
  },
  {
    slug: "gsa-calc-rates",
    name: "GSA CALC Labor Ceiling Rates",
    description: "Hourly ceiling rates that US government contractors charge by job title (e.g. accountant, auditor), with vendor, experience and contract. A benchmark for professional fees.",
    category: "business",
    homepage: "https://open.gsa.gov/api/dx-calc-api/",
    baseUrl: "https://api.gsa.gov",
    ops: [
      {
        path: "/acquisition/calc/v3/api/ceilingrates/",
        operationId: "searchCeilingRates",
        summary: "Search government contract labor rates by job title",
        tags: ["rates"],
        params: [
          p("keyword", "string", "accountant", { required: true, description: "Job title or words" }),
          p("page_size", "integer", 3, { description: "Results per page" }),
          p("page", "integer", 1, { description: "Page number" }),
        ],
      },
    ],
  },
  {
    slug: "tesouro-siconfi",
    name: "Brazil Treasury SICONFI",
    description: "Brazilian public sector accounting data from the National Treasury: the list of states and municipalities and their fiscal reports.",
    category: "government",
    homepage: "https://apidatalake.tesouro.gov.br/docs/siconfi/",
    baseUrl: "https://apidatalake.tesouro.gov.br",
    ops: [
      {
        path: "/ords/siconfi/tt/entes",
        operationId: "listEntities",
        summary: "List Brazilian states and municipalities with their codes",
        tags: ["public-accounts"],
        params: [
          p("limit", "integer", 3, { required: true, description: "Rows to return" }),
          p("offset", "integer", 0, { description: "Rows to skip" }),
        ],
      },
      {
        path: "/ords/siconfi/tt/rreo",
        operationId: "getBudgetExecutionReport",
        summary: "Budget execution report lines of a state or municipality",
        tags: ["public-accounts"],
        params: [
          p("an_exercicio", "integer", 2023, { required: true, description: "Year" }),
          p("nr_periodo", "integer", 6, { required: true, description: "Two-month period 1-6" }),
          p("co_tipo_demonstrativo", "string", "RREO", { required: true, description: "Report type" }),
          p("id_ente", "integer", 35, { required: true, description: "Entity code (IBGE); 35 = São Paulo state" }),
          p("limit", "integer", 3, { required: true, description: "Rows to return" }),
        ],
      },
    ],
  },
  {
    slug: "statistics-finland-classifications",
    name: "Statistics Finland Classifications",
    description: "Official classification code lists from Statistics Finland, including the industry classification (TOL/NACE): list classifications and look up a code.",
    category: "data",
    homepage: "https://data.stat.fi/api/classifications/v2/",
    baseUrl: "https://data.stat.fi",
    ops: [
      {
        path: "/api/classifications/v2/classifications",
        operationId: "listClassifications",
        summary: "List available classifications",
        tags: ["classifications"],
        params: [
          p("format", "string", "json", { required: true, description: "Response format" }),
        ],
      },
      {
        path: "/api/classifications/v2/classifications/{classification}/classificationItems/{code}",
        operationId: "getClassificationItem",
        summary: "Look up one code in a classification",
        tags: ["classifications"],
        params: [
          p("classification", "string", "toimiala_1_20080101", { in: "path", description: "Classification id; this one is the industry classification TOL 2008" }),
          p("code", "string", "69201", { in: "path", description: "Code; 69201 is bookkeeping and accounting" }),
          p("content", "string", "data", { required: true, description: "Keep as data" }),
          p("meta", "string", "max", { required: true, description: "Detail level" }),
          p("lang", "string", "en", { required: true, description: "fi, sv or en" }),
          p("format", "string", "json", { required: true, description: "Response format" }),
        ],
      },
    ],
  },
];
