# Finans Meydanı

Official Türkiye economic data

Hosted MCP server `https://api.finansmeydani.com/mcp`, listed in the official MCP registry as `com.finansmeydani/finansmeydani`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Turkey inflation (enflasyon)** (`data.finansmeydani_get_turkey_inflation.get`): Use this when the user asks about inflation in Turkey (enflasyon, TÜFE, Yİ-ÜFE). The latest consumer prices with annual and monthly change, core inflation, food and rent inflation, and producer prices.
- **Turkey exchange rates (döviz kuru)** (`data.finansmeydani_get_turkey_exchange_rates.get`): Use this when the user asks for the Turkish lira's exchange rate (dolar kuru, euro kuru, sterlin). The central bank's (TCMB) buying and selling rates for the US dollar, euro and pound.
- **Turkey interest rates (faiz)** (`data.finansmeydani_get_turkey_interest_rates.get`): Use this when the user asks about interest rates in Turkey (politika faizi, mevduat faizi, kredi faizi). The central bank's policy and overnight lending rates, and banks' average rates on new lira deposits and consumer, housing, vehicle and commercial loans.
- **Turkey central bank (TCMB, net rezerv)** (`data.finansmeydani_get_turkey_central_bank.get`): Use this when the user asks about Turkey's central bank (TCMB, Merkez Bankası): net reserves and net reserves excluding swaps (net rezerv, swap hariç net rezerv), gross reserves, swaps and the policy rate.
- **Turkey housing (konut)** (`data.finansmeydani_get_turkey_housing.get`): Use this when the user asks about housing in Turkey (konut fiyatları, konut satışları, kira). The house price index, monthly home sales with sales to foreigners and mortgaged sales, and the new-tenant rent index.
- **Turkey amounts in force (asgari ücret, vergi)** (`data.finansmeydani_get_turkey_official_amounts.get`): Use this when the user asks for an amount or rate in force in Turkey: minimum wage (asgari ücret), income tax brackets (vergi dilimleri), severance pay ceiling (kıdem tazminatı tavanı), social security floor and ceiling, lowest pension, civil servant pay, unemployment benefit, deposit withholding tax, VAT rates, revaluation rate, passport and title deed fees. Each page's opening, in Turkish.
