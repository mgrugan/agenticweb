# EsimTao — Global Travel eSIM Data Calculator, Advisor & Device Checker

Calculate travel data needs, check phone eSIM hardware & compare fair GB prices globally.

Hosted MCP server `https://esimtao.com/api/mcp`, listed in the official MCP registry as `com.esimtao/mcp`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Check FUP Throttling & Hotspot Policies** (`travel.mcp_check_fup_hotspot.get`): Inspect Fair Usage Policy (FUP) daily high-speed caps, post-cap throttle speeds, and hotspot/tethering support by destination and/or provider across live EsimTao plans. Explicitly counts and labels undisclosed unlimited FUP rules as "Unverified".
- **Get Verified Promo Codes & eSIM Deals** (`travel.mcp_get_verified_promo_codes.get`): Retrieve verified active eSIM promo codes, free trials, keep-alive offers, and removable eUICC hardware deals from EsimTao DEALS_DATA, including coupon codes, discount terms, minimum spend conditions, and canonical /deals URLs.
- **Check Smartphone/Tablet/Laptop eSIM Compatibility** (`travel.mcp_check_device_esim.get`): Check native eSIM hardware compatibility against EsimTao device compatibility dataset (iPhone, Samsung Galaxy, Google Pixel, Xiaomi, Oppo, Huawei, Honor, Sony, Motorola, iPads, Windows WWAN laptops, MacBooks), including honest Mainland China dual-SIM, regional SKU, and carrier-lock caveats.
- **Find Low-Cost Long-Term Keep-Alive & SMS-OTP SIMs** (`travel.mcp_find_keepalive_sim.search`): Find verified low-cost long-term overseas keep-alive / SMS-OTP eSIM & SIM options (Club SIM, Tello, Ultra Mobile PayGo, 3HK, CSL, Skinny, Saily US +1, AIS, eSIM.gg, etc.) with annual keep-alive costs, Wi-Fi Calling, KYC rules, and official EsimTao guide URLs.
