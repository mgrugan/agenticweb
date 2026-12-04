import { p } from "./curated-p.js";
import type { CuratedSite } from "./curated.js";

export const MKT_WEB: CuratedSite[] = [
  {
    slug: "google-public-dns",
    name: "Google Public DNS Lookup",
    description: "Look up the public DNS records of any domain: which mail servers it uses, and whether its email sender rules (SPF and DMARC) are set up, which matters for getting campaign emails delivered.",
    category: "web",
    homepage: "https://developers.google.com/speed/public-dns/docs/doh/json",
    baseUrl: "https://dns.google",
    ops: [
      {
        path: "/resolve",
        operationId: "mailServers",
        summary: "Mail servers (MX records) for a domain",
        tags: ["email"],
        params: [
          p("name", "string", "wikipedia.org", { required: true, description: "Domain name, e.g. example.com" }),
          p("type", "string", "MX", { required: true, description: "Always MX" }),
        ],
      },
      {
        path: "/resolve",
        operationId: "spfRecord",
        summary: "Email sender policy (SPF) and other TXT records for a domain",
        tags: ["email"],
        params: [
          p("name", "string", "wikipedia.org", { required: true, description: "Domain name, e.g. example.com. The SPF rule is the TXT record starting with v=spf1" }),
          p("type", "string", "TXT", { required: true, description: "Always TXT" }),
        ],
      },
      {
        path: "/resolve",
        operationId: "dmarcPolicy",
        summary: "Email spoofing protection policy (DMARC) for a domain",
        tags: ["email"],
        params: [
          p("name", "string", "_dmarc.wikipedia.org", { required: true, description: "The domain with _dmarc. in front, e.g. _dmarc.example.com" }),
          p("type", "string", "TXT", { required: true, description: "Always TXT" }),
        ],
      },
      {
        path: "/resolve",
        operationId: "siteAddresses",
        summary: "IP addresses a website points to (A records)",
        tags: ["dns"],
        params: [
          p("name", "string", "example.com", { required: true, description: "Domain name, e.g. example.com" }),
          p("type", "string", "A", { required: true, description: "Always A" }),
        ],
      },
      {
        path: "/resolve",
        operationId: "nameServers",
        summary: "Name servers (DNS hosting provider) for a domain",
        tags: ["dns"],
        params: [
          p("name", "string", "example.com", { required: true, description: "Domain name, e.g. example.com" }),
          p("type", "string", "NS", { required: true, description: "Always NS" }),
        ],
      },
    ],
  },
  {
    slug: "verisign-rdap",
    name: "Verisign Domain Registration (.com / .net)",
    description: "Official registration record for any .com or .net domain: when it was registered, when it expires, which registrar holds it and its status.",
    category: "web",
    homepage: "https://www.verisign.com/en_US/domain-names/registration-data-access-protocol/index.xhtml",
    baseUrl: "https://rdap.verisign.com",
    ops: [
      {
        path: "/com/v1/domain/{domain}",
        operationId: "comDomain",
        summary: "Registration details of a .com domain",
        tags: ["domains"],
        params: [
          p("domain", "string", "example.com", { in: "path", description: "A .com domain name" }),
        ],
      },
      {
        path: "/net/v1/domain/{domain}",
        operationId: "netDomain",
        summary: "Registration details of a .net domain",
        tags: ["domains"],
        params: [
          p("domain", "string", "example.net", { in: "path", description: "A .net domain name" }),
        ],
      },
    ],
  },
  {
    slug: "pir-org-rdap",
    name: "Public Interest Registry (.org domains)",
    description: "Official registration record for any .org domain: registration and expiry dates, registrar and status.",
    category: "web",
    homepage: "https://thenew.org/org-people/domain-products/rdap/",
    baseUrl: "https://rdap.publicinterestregistry.org",
    ops: [
      {
        path: "/rdap/domain/{domain}",
        operationId: "orgDomain",
        summary: "Registration details of a .org domain",
        tags: ["domains"],
        params: [
          p("domain", "string", "wikipedia.org", { in: "path", description: "A .org domain name" }),
        ],
      },
    ],
  },
  {
    slug: "iana-tld-rdap",
    name: "IANA Top-Level Domain Registry",
    description: "Look up who runs a domain ending such as .com, .io or .shop, and find the official registration-data server for every domain ending.",
    category: "web",
    homepage: "https://www.iana.org/domains/root/db",
    baseUrl: "https://rdap.iana.org",
    ops: [
      {
        path: "/domain/{tld}",
        operationId: "tldInfo",
        summary: "Who operates a domain ending (TLD) and its name servers",
        tags: ["domains"],
        params: [
          p("tld", "string", "com", { in: "path", description: "Domain ending without the dot, e.g. com, io, shop" }),
        ],
      },
    ],
  },
  {
    slug: "who-dat-whois",
    name: "Who-Dat WHOIS Lookup",
    description: "Free WHOIS lookup: see whether a domain is registered, who the registrar is, and when it was created and expires.",
    category: "web",
    homepage: "https://who-dat.as93.net/docs",
    baseUrl: "https://who-dat.as93.net",
    ops: [
      {
        path: "/{domain}",
        operationId: "whois",
        summary: "WHOIS record for a domain",
        tags: ["domains"],
        params: [
          p("domain", "string", "example.com", { in: "path", description: "Domain name, e.g. example.com" }),
        ],
      },
    ],
  },
  {
    slug: "networkcalc",
    name: "NetworkCalc Site Checks",
    description: "Quick technical checks for a website: all its DNS records in one call, its domain registration dates, and details of its SSL certificate including expiry date.",
    category: "web",
    homepage: "https://networkcalc.com/api/docs/",
    baseUrl: "https://networkcalc.com",
    ops: [
      {
        path: "/api/dns/lookup/{hostname}",
        operationId: "dnsLookup",
        summary: "All DNS records (A, MX, NS, TXT...) of a domain in one call",
        tags: ["dns"],
        params: [
          p("hostname", "string", "example.com", { in: "path", description: "Domain name, e.g. example.com" }),
        ],
      },
      {
        path: "/api/dns/whois/{hostname}",
        operationId: "whois",
        summary: "Domain registration and expiry dates",
        tags: ["domains"],
        params: [
          p("hostname", "string", "example.com", { in: "path", description: "Domain name, e.g. example.com" }),
        ],
      },
      {
        path: "/api/security/certificate/{hostname}",
        operationId: "sslCertificate",
        summary: "SSL certificate of a website: issuer, validity and expiry",
        tags: ["ssl"],
        params: [
          p("hostname", "string", "example.com", { in: "path", description: "Website host name, e.g. example.com" }),
        ],
      },
    ],
  },
  {
    slug: "cert-spotter",
    name: "Cert Spotter Certificate Search",
    description: "See the SSL certificates that have been issued for a domain and its subdomains - useful for site audits and for discovering a brand's subdomains.",
    category: "web",
    homepage: "https://sslmate.com/help/reference/ct_search_api_v1",
    baseUrl: "https://api.certspotter.com",
    ops: [
      {
        path: "/v1/issuances",
        operationId: "certificatesForDomain",
        summary: "SSL certificates issued for a domain",
        tags: ["ssl"],
        params: [
          p("domain", "string", "example.com", { required: true, description: "Domain name, e.g. example.com" }),
          p("include_subdomains", "boolean", true, { description: "Also include certificates for subdomains" }),
          p("expand", "string", "dns_names", { description: "Extra detail to include: dns_names, issuer or cert" }),
        ],
      },
    ],
  },
  {
    slug: "hsts-preload",
    name: "HSTS Preload List Status",
    description: "Check whether a website is on the browsers' built-in HTTPS-only (HSTS preload) list - a common item in technical site audits.",
    category: "web",
    homepage: "https://hstspreload.org/",
    baseUrl: "https://hstspreload.org",
    ops: [
      {
        path: "/api/v2/status",
        operationId: "preloadStatus",
        summary: "Whether a domain is on the HSTS preload list",
        tags: ["security"],
        params: [
          p("domain", "string", "wikipedia.org", { required: true, description: "Domain name, e.g. example.com" }),
        ],
      },
    ],
  },
  {
    slug: "shodan-internetdb",
    name: "Shodan InternetDB",
    description: "Fast free lookup of what is publicly known about a server's IP address: open ports, host names and known vulnerabilities.",
    category: "web",
    homepage: "https://internetdb.shodan.io/",
    baseUrl: "https://internetdb.shodan.io",
    ops: [
      {
        path: "/{ip}",
        operationId: "ipInfo",
        summary: "Open ports, host names and known vulnerabilities for an IP address",
        tags: ["security"],
        params: [
          p("ip", "string", "8.8.8.8", { in: "path", description: "IP address, e.g. 8.8.8.8" }),
        ],
      },
    ],
  },
  {
    slug: "usercheck-email-domain",
    name: "UserCheck Email Domain Check",
    description: "Check an email domain before adding it to a mailing list: whether it is a disposable (throwaway) address provider, whether it can receive mail and how strict its sender rules are.",
    category: "tools",
    homepage: "https://www.usercheck.com/docs/api",
    baseUrl: "https://api.usercheck.com",
    ops: [
      {
        path: "/domain/{domain}",
        operationId: "checkDomain",
        summary: "Is an email domain disposable, and can it receive mail?",
        tags: ["email"],
        params: [
          p("domain", "string", "mailinator.com", { in: "path", description: "Email domain (the part after @), e.g. gmail.com" }),
        ],
      },
    ],
  },
  {
    slug: "kickbox-disposable",
    name: "Kickbox Disposable Email Check",
    description: "Instantly tell whether an email address or domain belongs to a disposable (throwaway) email service.",
    category: "tools",
    homepage: "https://open.kickbox.com/",
    baseUrl: "https://open.kickbox.com",
    ops: [
      {
        path: "/v1/disposable/{domain}",
        operationId: "isDisposable",
        summary: "Is this email domain or address disposable?",
        tags: ["email"],
        params: [
          p("domain", "string", "mailinator.com", { in: "path", description: "Email domain or full email address" }),
        ],
      },
    ],
  },
  {
    slug: "debounce-disposable",
    name: "DeBounce Disposable Email Check",
    description: "Check whether an email address comes from a disposable (temporary) email provider, to keep sign-up and newsletter lists clean.",
    category: "tools",
    homepage: "https://debounce.io/free-disposable-check-api/",
    baseUrl: "https://disposable.debounce.io",
    ops: [
      {
        path: "/",
        operationId: "isDisposable",
        summary: "Is this email address disposable?",
        tags: ["email"],
        params: [
          p("email", "string", "test@mailinator.com", { required: true, description: "Email address to check" }),
        ],
      },
    ],
  },
  {
    slug: "rapid-email-verifier",
    name: "Rapid Email Verifier",
    description: "Free open-source email checker: validates the format, whether the domain exists and accepts mail, and flags disposable or role-based (info@, sales@) addresses.",
    category: "tools",
    homepage: "https://rapid-email-verifier.fly.dev/",
    baseUrl: "https://rapid-email-verifier.fly.dev",
    ops: [
      {
        path: "/api/validate",
        operationId: "validateEmail",
        summary: "Validate an email address and get a quality score",
        tags: ["email"],
        params: [
          p("email", "string", "test@example.com", { required: true, description: "Email address to check" }),
        ],
      },
    ],
  },
  {
    slug: "ipwhois-geolocation",
    name: "ipwho.is IP Geolocation",
    description: "Find where an IP address is located: country, region, city, timezone, currency and internet provider - handy for geo-targeting and checking visitor locations.",
    category: "places",
    homepage: "https://ipwhois.io/documentation",
    baseUrl: "https://ipwho.is",
    ops: [
      {
        path: "/{ip}",
        operationId: "locateIp",
        summary: "Location, timezone and provider of an IP address",
        tags: ["geolocation"],
        params: [
          p("ip", "string", "8.8.8.8", { in: "path", description: "IP address, e.g. 8.8.8.8" }),
          p("lang", "string", undefined, { description: "Language for place names: en, de, es, fr, ja, pt-BR, ru, zh-CN" }),
        ],
      },
    ],
  },
  {
    slug: "country-is",
    name: "country.is IP to Country",
    description: "The simplest way to find which country an IP address belongs to.",
    category: "places",
    homepage: "https://country.is/",
    baseUrl: "https://api.country.is",
    ops: [
      {
        path: "/{ip}",
        operationId: "countryOfIp",
        summary: "Country of an IP address",
        tags: ["geolocation"],
        params: [
          p("ip", "string", "8.8.8.8", { in: "path", description: "IP address, e.g. 8.8.8.8" }),
        ],
      },
    ],
  },
  {
    slug: "geojs-ip",
    name: "GeoJS IP Lookup",
    description: "Free IP address lookup: country, city, coordinates, timezone and network owner.",
    category: "places",
    homepage: "https://www.geojs.io/docs/v1/endpoints/geo/",
    baseUrl: "https://get.geojs.io",
    ops: [
      {
        path: "/v1/ip/geo/{ip}.json",
        operationId: "geoOfIp",
        summary: "City, region, country, timezone and network of an IP address",
        tags: ["geolocation"],
        params: [
          p("ip", "string", "8.8.8.8", { in: "path", description: "IP address, e.g. 8.8.8.8" }),
        ],
      },
      {
        path: "/v1/ip/country/{ip}.json",
        operationId: "countryOfIp",
        summary: "Country of an IP address",
        tags: ["geolocation"],
        params: [
          p("ip", "string", "8.8.8.8", { in: "path", description: "IP address, e.g. 8.8.8.8" }),
        ],
      },
    ],
  },
  {
    slug: "db-ip-free",
    name: "DB-IP Free Geolocation",
    description: "Find the country, region and city of an IP address.",
    category: "places",
    homepage: "https://db-ip.com/api/doc.php",
    baseUrl: "https://api.db-ip.com",
    ops: [
      {
        path: "/v2/free/{ip}",
        operationId: "locateIp",
        summary: "Country, region and city of an IP address",
        tags: ["geolocation"],
        params: [
          p("ip", "string", "8.8.8.8", { in: "path", description: "IP address, e.g. 8.8.8.8" }),
        ],
      },
    ],
  },
  {
    slug: "bigdatacloud-reverse-geocode",
    name: "BigDataCloud Reverse Geocoding",
    description: "Turn map coordinates into a place: city, region, country and postcode, in the language you choose.",
    category: "places",
    homepage: "https://www.bigdatacloud.com/free-api/free-reverse-geocode-to-city-api",
    baseUrl: "https://api.bigdatacloud.net",
    ops: [
      {
        path: "/data/reverse-geocode-client",
        operationId: "placeAtCoordinates",
        summary: "City, region and country at given coordinates",
        tags: ["geocoding"],
        params: [
          p("latitude", "number", 38.72, { required: true, description: "Latitude" }),
          p("longitude", "number", -9.14, { required: true, description: "Longitude" }),
          p("localityLanguage", "string", "en", { description: "Language code for place names, e.g. en, pt, de" }),
        ],
      },
    ],
  },
  {
    slug: "languagetool",
    name: "LanguageTool Proofreading",
    description: "Check any text for spelling, grammar and style mistakes in more than 30 languages before it is published.",
    category: "text",
    homepage: "https://languagetool.org/http-api/swagger-ui/",
    baseUrl: "https://api.languagetool.org",
    ops: [
      {
        path: "/v2/check",
        operationId: "checkText",
        summary: "Find spelling and grammar mistakes in a text",
        tags: ["proofreading"],
        params: [
          p("text", "string", "Their going to love this offer", { required: true, description: "The text to check" }),
          p("language", "string", "en-US", { required: true, description: "Language code such as en-US, en-GB, de-DE, fr, es, pt-PT, or auto to detect it" }),
        ],
      },
      { path: "/v2/languages", operationId: "languages", summary: "Languages that can be checked", tags: ["proofreading"], params: [] },
    ],
  },
  {
    slug: "datamuse",
    name: "Datamuse Word Finder",
    description: "A word-finding tool for writers: get words with a similar meaning, synonyms, rhymes, words that sound alike and spelling suggestions - great for headlines, slogans and product names.",
    category: "text",
    homepage: "https://www.datamuse.com/api/",
    baseUrl: "https://api.datamuse.com",
    ops: [
      {
        path: "/words",
        operationId: "similarMeaning",
        summary: "Words with a similar meaning to a word or phrase",
        tags: ["words"],
        params: [
          p("ml", "string", "fast", { required: true, description: "Word or phrase to find related words for" }),
          p("max", "integer", 10, { description: "Maximum number of results" }),
        ],
      },
      {
        path: "/words",
        operationId: "synonyms",
        summary: "Synonyms of a word",
        tags: ["words"],
        params: [
          p("rel_syn", "string", "cheap", { required: true, description: "Word to find synonyms for" }),
          p("max", "integer", 10, { description: "Maximum number of results" }),
        ],
      },
      {
        path: "/words",
        operationId: "rhymes",
        summary: "Words that rhyme with a word",
        tags: ["words"],
        params: [
          p("rel_rhy", "string", "brand", { required: true, description: "Word to rhyme with" }),
          p("max", "integer", 10, { description: "Maximum number of results" }),
        ],
      },
      {
        path: "/words",
        operationId: "soundsLike",
        summary: "Words that sound like a word (useful when checking brand names)",
        tags: ["words"],
        params: [
          p("sl", "string", "nike", { required: true, description: "Word or name to compare" }),
          p("max", "integer", 5, { description: "Maximum number of results" }),
        ],
      },
      {
        path: "/sug",
        operationId: "autocomplete",
        summary: "Complete a partly typed word",
        tags: ["words"],
        params: [
          p("s", "string", "mark", { required: true, description: "The first letters of a word" }),
          p("max", "integer", 10, { description: "Maximum number of results" }),
        ],
      },
    ],
  },
  {
    slug: "rhymebrain",
    name: "RhymeBrain",
    description: "Find rhymes and invent blended words (portmanteaus) from any word - useful for slogans, jingles and naming.",
    category: "text",
    homepage: "https://rhymebrain.com/api.html",
    baseUrl: "https://rhymebrain.com",
    ops: [
      {
        path: "/talk",
        operationId: "rhymes",
        summary: "Words that rhyme with a word",
        tags: ["words"],
        params: [
          p("function", "string", "getRhymes", { required: true, description: "Always getRhymes" }),
          p("word", "string", "brand", { required: true, description: "Word to rhyme with" }),
          p("maxResults", "integer", 10, { description: "Maximum number of results" }),
        ],
      },
      {
        path: "/talk",
        operationId: "blendedWords",
        summary: "Invented blended words (portmanteaus) based on a word",
        tags: ["naming"],
        params: [
          p("function", "string", "getPortmanteaus", { required: true, description: "Always getPortmanteaus" }),
          p("word", "string", "brand", { required: true, description: "Word to blend with others" }),
          p("maxResults", "integer", 10, { description: "Maximum number of results" }),
        ],
      },
    ],
  },
  {
    slug: "free-dictionary-api-multi",
    name: "FreeDictionaryAPI.com",
    description: "Dictionary entries in many languages, based on Wiktionary: definitions, pronunciations, synonyms and translations of a word.",
    category: "text",
    homepage: "https://freedictionaryapi.com/",
    baseUrl: "https://freedictionaryapi.com",
    ops: [
      {
        path: "/api/v1/entries/{language}/{word}",
        operationId: "lookupWord",
        summary: "Definitions, synonyms and translations of a word",
        tags: ["dictionary"],
        params: [
          p("language", "string", "en", { in: "path", description: "Language code of the word, e.g. en, de, fr, es" }),
          p("word", "string", "brand", { in: "path", description: "The word to look up" }),
        ],
      },
    ],
  },
  {
    slug: "urban-dictionary",
    name: "Urban Dictionary",
    description: "Look up the slang meaning of a word or phrase - a useful sanity check before using it as a brand name, hashtag or campaign line.",
    category: "text",
    homepage: "https://www.urbandictionary.com/",
    baseUrl: "https://api.urbandictionary.com",
    ops: [
      {
        path: "/v0/define",
        operationId: "slangMeaning",
        summary: "Slang definitions of a word or phrase",
        tags: ["slang"],
        params: [
          p("term", "string", "brand", { required: true, description: "Word or phrase to look up" }),
        ],
      },
    ],
  },
  {
    slug: "purgomalum",
    name: "PurgoMalum Profanity Filter",
    description: "Check a piece of text for profanity and get back a cleaned version with offensive words masked.",
    category: "text",
    homepage: "https://www.purgomalum.com/",
    baseUrl: "https://www.purgomalum.com",
    ops: [
      {
        path: "/service/json",
        operationId: "cleanText",
        summary: "Mask any profanity in a text",
        tags: ["moderation"],
        params: [
          p("text", "string", "this is some test input", { required: true, description: "The text to check" }),
          p("fill_char", "string", undefined, { description: "Character used to mask bad words, e.g. * or -" }),
        ],
      },
    ],
  },
  {
    slug: "tatoeba-sentences",
    name: "Tatoeba Example Sentences",
    description: "Search millions of human-written example sentences with their translations into other languages - useful for checking how a phrase is really said when localising copy.",
    category: "text",
    homepage: "https://api.tatoeba.org/",
    baseUrl: "https://api.tatoeba.org",
    ops: [
      {
        path: "/unstable/sentences",
        operationId: "translatedExamples",
        summary: "Example sentences containing a phrase, with human translations",
        tags: ["translation"],
        params: [
          p("lang", "string", "eng", { required: true, description: "Three-letter code of the language to search in, e.g. eng, fra, deu, spa, por" }),
          p("q", "string", "thank you", { required: true, description: "Word or phrase to search for" }),
          p("sort", "string", "relevance", { required: true, description: "Sort order: relevance, words, created or modified" }),
          p("trans:lang", "string", "spa", { description: "Only sentences translated into this language (three-letter code)" }),
          p("limit", "integer", 5, { description: "Maximum number of sentences" }),
        ],
      },
    ],
  },
  {
    slug: "google-suggest",
    name: "Google Search Suggestions",
    description: "See what Google suggests as people type a search - a quick way to discover popular keywords and questions for SEO and content ideas.",
    category: "web",
    homepage: "https://www.google.com/",
    baseUrl: "https://suggestqueries.google.com",
    ops: [
      {
        path: "/complete/search",
        operationId: "keywordSuggestions",
        summary: "Search phrases Google suggests for a keyword",
        tags: ["keywords"],
        params: [
          p("client", "string", "firefox", { required: true, description: "Always firefox (returns plain JSON)" }),
          p("q", "string", "email marketing", { required: true, description: "Keyword or the start of a search phrase" }),
          p("hl", "string", "en", { description: "Language code for the suggestions, e.g. en, de, es" }),
        ],
      },
    ],
  },
  {
    slug: "bing-suggest",
    name: "Bing Search Suggestions",
    description: "See what Bing suggests as people type a search, for keyword research and content ideas.",
    category: "web",
    homepage: "https://www.bing.com/",
    baseUrl: "https://api.bing.com",
    ops: [
      {
        path: "/osjson.aspx",
        operationId: "keywordSuggestions",
        summary: "Search phrases Bing suggests for a keyword",
        tags: ["keywords"],
        params: [
          p("query", "string", "email marketing", { required: true, description: "Keyword or the start of a search phrase" }),
        ],
      },
    ],
  },
  {
    slug: "web-platform-status",
    name: "Web Platform Status (Baseline)",
    description: "Find out whether a web feature (for example CSS grid) works in all major browsers and since when - helps decide if a design or site feature is safe to use.",
    category: "web",
    homepage: "https://webstatus.dev/",
    baseUrl: "https://api.webstatus.dev",
    ops: [
      {
        path: "/v1/features",
        operationId: "searchFeatures",
        summary: "Search web features and their browser support",
        tags: ["browsers"],
        params: [
          p("q", "string", "grid", { description: "Search text" }),
          p("page_size", "integer", 5, { description: "Results per page" }),
        ],
      },
      {
        path: "/v1/features/{feature_id}",
        operationId: "featureDetail",
        summary: "Browser support of one web feature",
        tags: ["browsers"],
        params: [
          p("feature_id", "string", "grid", { in: "path", description: "Feature ID from a search, e.g. grid, flexbox" }),
        ],
      },
    ],
  },
  {
    slug: "website-carbon",
    name: "Website Carbon Calculator",
    description: "Estimate the carbon emissions of a web page from its size, with a simple A+ to F rating - useful for sustainability sections in site audits.",
    category: "web",
    homepage: "https://api.websitecarbon.com/",
    baseUrl: "https://api.websitecarbon.com",
    ops: [
      {
        path: "/data",
        operationId: "carbonFromBytes",
        summary: "Estimated CO2 per page view for a page of a given size",
        tags: ["sustainability"],
        params: [
          p("bytes", "integer", 1000000, { required: true, description: "Size of the page in bytes (data transferred when it loads)" }),
          p("green", "integer", 1, { required: true, description: "1 if the site uses green hosting, 0 if not" }),
        ],
      },
    ],
  },
  {
    slug: "green-web-check",
    name: "Green Web Foundation",
    description: "Check whether a website is hosted on green (renewable-powered) servers, and how carbon-intensive the electricity grid is where a server is located.",
    category: "web",
    homepage: "https://developers.thegreenwebfoundation.org/api/greencheck/v3/check-single-domain/",
    baseUrl: "https://api.thegreenwebfoundation.org",
    ops: [
      {
        path: "/api/v3/greencheck/{domain}",
        operationId: "greenCheck",
        summary: "Is a website hosted on green energy?",
        tags: ["sustainability"],
        params: [
          p("domain", "string", "wikipedia.org", { in: "path", description: "Domain name, e.g. example.com" }),
        ],
      },
      {
        path: "/api/v3/ip-to-co2intensity/{ip}",
        operationId: "co2Intensity",
        summary: "Carbon intensity of the electricity grid at a server's location",
        tags: ["sustainability"],
        params: [
          p("ip", "string", "8.8.8.8", { in: "path", description: "IP address, e.g. 8.8.8.8" }),
        ],
      },
    ],
  },
  {
    slug: "noembed",
    name: "Noembed Link Previews",
    description: "Get the title, author, thumbnail and embed code for links from YouTube, Vimeo, Flickr, Twitter and many other sites through one service.",
    category: "media",
    homepage: "https://noembed.com/",
    baseUrl: "https://noembed.com",
    ops: [
      {
        path: "/embed",
        operationId: "embedInfo",
        summary: "Title, author, thumbnail and embed code for a link",
        tags: ["embed"],
        params: [
          p("url", "string", "https://www.youtube.com/watch?v=jNQXAC9IVRw", { required: true, description: "Full link to the video, photo or post" }),
        ],
      },
    ],
  },
  {
    slug: "vimeo-oembed",
    name: "Vimeo Video Info (oEmbed)",
    description: "Get the title, author, duration, thumbnail and embed code for any public Vimeo video from its link.",
    category: "media",
    homepage: "https://developer.vimeo.com/api/oembed/videos",
    baseUrl: "https://vimeo.com",
    ops: [
      {
        path: "/api/oembed.json",
        operationId: "videoInfo",
        summary: "Title, author, duration, thumbnail and embed code for a Vimeo video",
        tags: ["embed"],
        params: [
          p("url", "string", "https://vimeo.com/76979871", { required: true, description: "Full Vimeo video link" }),
        ],
      },
    ],
  },
  {
    slug: "spotify-oembed",
    name: "Spotify Embed Info (oEmbed)",
    description: "Get the title, cover image and embed player code for a Spotify track, album, playlist or podcast episode from its link.",
    category: "media",
    homepage: "https://developer.spotify.com/documentation/embeds/reference/oembed",
    baseUrl: "https://open.spotify.com",
    ops: [
      {
        path: "/oembed",
        operationId: "embedInfo",
        summary: "Title, cover image and embed code for a Spotify link",
        tags: ["embed"],
        params: [
          p("url", "string", "https://open.spotify.com/track/4cOdK2wGLETKBW3PvgPWqT", { required: true, description: "Full Spotify link to a track, album, playlist, show or episode" }),
        ],
      },
    ],
  },
  {
    slug: "tiktok-oembed",
    name: "TikTok Video Info (oEmbed)",
    description: "Get the caption, creator name, thumbnail and embed code for a public TikTok video from its link.",
    category: "media",
    homepage: "https://developers.tiktok.com/doc/embed-videos/",
    baseUrl: "https://www.tiktok.com",
    ops: [
      {
        path: "/oembed",
        operationId: "videoInfo",
        summary: "Caption, creator, thumbnail and embed code for a TikTok video",
        tags: ["embed"],
        params: [
          p("url", "string", "https://www.tiktok.com/@scout2015/video/6718335390845095173", { required: true, description: "Full TikTok video link" }),
        ],
      },
    ],
  },
  {
    slug: "bluesky-oembed",
    name: "Bluesky Post Embed (oEmbed)",
    description: "Get the author and ready-made embed code for a public Bluesky post from its link.",
    category: "media",
    homepage: "https://docs.bsky.app/docs/advanced-guides/oembed",
    baseUrl: "https://embed.bsky.app",
    ops: [
      {
        path: "/oembed",
        operationId: "postEmbed",
        summary: "Author and embed code for a Bluesky post",
        tags: ["embed"],
        params: [
          p("url", "string", "https://bsky.app/profile/bsky.app/post/3l6oveex3ii2l", { required: true, description: "Full link to a Bluesky post" }),
        ],
      },
    ],
  },
  {
    slug: "fontsource",
    name: "Fontsource Open-Source Fonts",
    description: "Browse more than 1,500 free open-source fonts (including all Google Fonts): find fonts by style, and get weights, supported languages, licence and download links.",
    category: "media",
    homepage: "https://fontsource.org/docs/api/introduction",
    baseUrl: "https://api.fontsource.org",
    ops: [
      {
        path: "/v1/fonts",
        operationId: "findFont",
        summary: "Find a font by its family name",
        tags: ["fonts"],
        params: [
          p("family", "string", "Roboto", { required: true, description: "Font family name" }),
        ],
      },
      {
        path: "/v1/fonts/{id}",
        operationId: "fontDetail",
        summary: "Weights, styles, licence and file links for a font",
        tags: ["fonts"],
        params: [
          p("id", "string", "roboto", { in: "path", description: "Font ID (lowercase name with dashes), e.g. open-sans" }),
        ],
      },
    ],
  },
  {
    slug: "fontshare",
    name: "Fontshare Free Fonts",
    description: "Browse Fontshare's catalogue of professional-grade fonts that are free for commercial use, with their styles, designers and tags.",
    category: "media",
    homepage: "https://www.fontshare.com/",
    baseUrl: "https://api.fontshare.com",
    ops: [
      {
        path: "/v2/fonts",
        operationId: "listFonts",
        summary: "List free fonts with styles, designers and tags",
        tags: ["fonts"],
        params: [
          p("limit", "integer", 3, { description: "Number of fonts per page" }),
          p("offset", "integer", undefined, { description: "Number of fonts to skip" }),
        ],
      },
    ],
  },
  {
    slug: "iconify",
    name: "Iconify Icon Search",
    description: "Search over 200,000 open-source icons from 150+ icon sets (Material, Font Awesome, Tabler and more), and see each set's licence.",
    category: "media",
    homepage: "https://iconify.design/docs/api/",
    baseUrl: "https://api.iconify.design",
    ops: [
      {
        path: "/search",
        operationId: "searchIcons",
        summary: "Search icons by keyword",
        tags: ["icons"],
        params: [
          p("query", "string", "arrow", { required: true, description: "Keyword to search for" }),
          p("limit", "integer", 32, { description: "Maximum number of icons (32-999)" }),
        ],
      },
      {
        path: "/collections",
        operationId: "iconSet",
        summary: "Name, author, licence and size of an icon set",
        tags: ["icons"],
        params: [
          p("prefix", "string", "mdi", { required: true, description: "Icon set prefix, e.g. mdi, tabler, lucide" }),
        ],
      },
      {
        path: "/{prefix}.json",
        operationId: "iconData",
        summary: "SVG drawing data for chosen icons from a set",
        tags: ["icons"],
        params: [
          p("prefix", "string", "mdi", { in: "path", description: "Icon set prefix, e.g. mdi" }),
          p("icons", "string", "home,account", { required: true, description: "Comma-separated icon names" }),
        ],
      },
    ],
  },
  {
    slug: "the-color-api",
    name: "The Color API",
    description: "Convert any colour between HEX, RGB, HSL and CMYK, get its name, and generate matching colour schemes for a brand palette.",
    category: "media",
    homepage: "https://www.thecolorapi.com/docs",
    baseUrl: "https://www.thecolorapi.com",
    ops: [
      {
        path: "/id",
        operationId: "identifyColor",
        summary: "Name and all colour formats for a colour",
        tags: ["colour"],
        params: [
          p("hex", "string", "0047AB", { required: true, description: "Colour as a 6-digit hex code without #" }),
        ],
      },
      {
        path: "/scheme",
        operationId: "colorScheme",
        summary: "Generate a colour scheme from a starting colour",
        tags: ["colour"],
        params: [
          p("hex", "string", "0047AB", { required: true, description: "Starting colour as a 6-digit hex code without #" }),
          p("mode", "string", "analogic", { description: "Scheme type: monochrome, analogic, complement, analogic-complement, triad or quad" }),
          p("count", "integer", 5, { description: "Number of colours" }),
        ],
      },
    ],
  },
  {
    slug: "colornames-org",
    name: "colornames.org",
    description: "Get the crowd-voted everyday name of any colour from its hex code.",
    category: "media",
    homepage: "https://colornames.org/download/",
    baseUrl: "https://colornames.org",
    ops: [
      {
        path: "/search/json/",
        operationId: "colorName",
        summary: "Popular name of a colour",
        tags: ["colour"],
        params: [
          p("hex", "string", "FF0000", { required: true, description: "Colour as a 6-digit hex code without #" }),
        ],
      },
    ],
  },
  {
    slug: "emoji-family",
    name: "emoji.family",
    description: "Search the full set of emoji by keyword or browse them by group, with shortcodes and tags - handy for social posts and subject lines.",
    category: "media",
    homepage: "https://www.emoji.family/api",
    baseUrl: "https://www.emoji.family",
    ops: [
      {
        path: "/api/emojis",
        operationId: "searchEmoji",
        summary: "Find emoji by keyword",
        tags: ["emoji"],
        params: [
          p("search", "string", "rocket", { required: true, description: "Keyword, e.g. rocket, heart, party" }),
        ],
      },
      {
        path: "/api/emojis",
        operationId: "emojiByGroup",
        summary: "All emoji in a group",
        tags: ["emoji"],
        params: [
          p("group", "string", "food-drink", { required: true, description: "Group: smileys-emotion, people-body, animals-nature, food-drink, travel-places, activities, objects, symbols or flags" }),
        ],
      },
    ],
  },
  {
    slug: "nasa-image-library",
    name: "NASA Image and Video Library",
    description: "Search NASA's library of space photos, videos and audio, which are generally free to use, and get links to the image files.",
    category: "media",
    homepage: "https://images.nasa.gov/docs/images.nasa.gov_api_docs.pdf",
    baseUrl: "https://images-api.nasa.gov",
    ops: [
      {
        path: "/search",
        operationId: "searchMedia",
        summary: "Search NASA images, videos and audio",
        tags: ["images"],
        params: [
          p("q", "string", "earth", { required: true, description: "Search text" }),
          p("media_type", "string", "image", { description: "image, video or audio" }),
          p("page_size", "integer", 5, { description: "Results per page" }),
        ],
      },
      {
        path: "/asset/{nasa_id}",
        operationId: "assetFiles",
        summary: "Download links for all sizes of one item",
        tags: ["images"],
        params: [
          p("nasa_id", "string", "PIA00342", { in: "path", description: "NASA ID from a search result" }),
        ],
      },
    ],
  },
  {
    slug: "cleveland-museum-art",
    name: "Cleveland Museum of Art Open Access",
    description: "Search more than 60,000 artworks from the Cleveland Museum of Art, many with high-resolution images released into the public domain (CC0) for free use.",
    category: "media",
    homepage: "https://openaccess-api.clevelandart.org/",
    baseUrl: "https://openaccess-api.clevelandart.org",
    ops: [
      {
        path: "/api/artworks/",
        operationId: "searchArtworks",
        summary: "Search artworks, optionally only free-to-use ones with images",
        tags: ["art"],
        params: [
          p("q", "string", "landscape", { required: true, description: "Search text" }),
          p("has_image", "integer", 1, { description: "1 to return only artworks with an image" }),
          p("cc0", "integer", undefined, { description: "1 to return only public-domain (CC0) artworks" }),
          p("limit", "integer", 3, { description: "Maximum number of results" }),
        ],
      },
    ],
  },
  {
    slug: "va-museum",
    name: "V&A Museum Collections",
    description: "Search over a million objects of art, design, fashion and advertising from London's Victoria and Albert Museum, with images.",
    category: "media",
    homepage: "https://developers.vam.ac.uk/guide/v2/welcome.html",
    baseUrl: "https://api.vam.ac.uk",
    ops: [
      {
        path: "/v2/objects/search",
        operationId: "searchObjects",
        summary: "Search the V&A collection",
        tags: ["art"],
        params: [
          p("q", "string", "poster", { required: true, description: "Search text" }),
          p("page_size", "integer", 3, { description: "Results per page" }),
        ],
      },
      {
        path: "/v2/object/{systemNumber}",
        operationId: "objectDetail",
        summary: "Full record of one object",
        tags: ["art"],
        params: [
          p("systemNumber", "string", "O1275009", { in: "path", description: "System number from a search result" }),
        ],
      },
    ],
  },
  {
    slug: "internet-archive-search",
    name: "Internet Archive Search",
    description: "Search the Internet Archive's millions of free books, images, audio and video, and read the details of any item.",
    category: "media",
    homepage: "https://archive.org/developers/",
    baseUrl: "https://archive.org",
    ops: [
      {
        path: "/advancedsearch.php",
        operationId: "searchItems",
        summary: "Search archive items (images, audio, video, texts)",
        tags: ["archive"],
        params: [
          p("q", "string", "mediatype:image AND title:lisbon", { required: true, description: "Search query; add mediatype:image, audio, movies or texts to narrow it" }),
          p("fl[]", "string", "identifier,title", { required: true, description: "Fields to return, comma-separated" }),
          p("output", "string", "json", { required: true, description: "Always json" }),
          p("rows", "integer", 5, { description: "Number of results" }),
        ],
      },
      {
        path: "/metadata/{identifier}",
        operationId: "itemDetail",
        summary: "Details and file list of one archive item",
        tags: ["archive"],
        params: [
          p("identifier", "string", "nasa", { in: "path", description: "Item identifier from a search result" }),
        ],
      },
    ],
  },
  {
    slug: "bacon-ipsum",
    name: "Bacon Ipsum",
    description: "Generate meaty placeholder text (a fun alternative to lorem ipsum) for design mock-ups and drafts.",
    category: "text",
    homepage: "https://baconipsum.com/json-api/",
    baseUrl: "https://baconipsum.com",
    ops: [
      {
        path: "/api/",
        operationId: "placeholderText",
        summary: "Generate placeholder paragraphs",
        tags: ["lorem"],
        params: [
          p("type", "string", "meat-and-filler", { required: true, description: "all-meat, or meat-and-filler to mix in classic lorem ipsum" }),
          p("paras", "integer", 2, { description: "Number of paragraphs" }),
          p("format", "string", "json", { required: true, description: "Always json" }),
        ],
      },
    ],
  },
  {
    slug: "hipster-ipsum",
    name: "Hipster Ipsum",
    description: "Generate quirky hipster-flavoured placeholder text for design mock-ups and drafts.",
    category: "text",
    homepage: "https://hipsum.co/the-api/",
    baseUrl: "https://hipsum.co",
    ops: [
      {
        path: "/api/",
        operationId: "placeholderText",
        summary: "Generate placeholder sentences",
        tags: ["lorem"],
        params: [
          p("type", "string", "hipster-centric", { required: true, description: "hipster-centric, or hipster-latin to mix in Latin" }),
          p("sentences", "integer", 3, { description: "Number of sentences" }),
        ],
      },
    ],
  },
  {
    slug: "random-user",
    name: "Random User Generator",
    description: "Generate realistic made-up people (name, photo, email, address) for personas, mock-ups and demo data.",
    category: "tools",
    homepage: "https://randomuser.me/documentation",
    baseUrl: "https://randomuser.me",
    ops: [
      {
        path: "/api/",
        operationId: "fakePeople",
        summary: "Generate made-up people for mock-ups",
        tags: ["personas"],
        params: [
          p("results", "integer", 3, { description: "How many people" }),
          p("nat", "string", "us", { description: "Nationality code(s), e.g. us, gb, fr, de, es, br" }),
          p("gender", "string", undefined, { description: "male or female" }),
        ],
      },
    ],
  },
  {
    slug: "dummyjson",
    name: "DummyJSON Sample Data",
    description: "Ready-made sample data for mock-ups and demos: fake products with prices and reviews, fake users and quotes.",
    category: "tools",
    homepage: "https://dummyjson.com/docs",
    baseUrl: "https://dummyjson.com",
    ops: [
      {
        path: "/products/search",
        operationId: "sampleProducts",
        summary: "Sample products matching a keyword",
        tags: ["mockups"],
        params: [
          p("q", "string", "phone", { required: true, description: "Keyword" }),
          p("limit", "integer", 3, { description: "Number of products" }),
        ],
      },
      {
        path: "/users",
        operationId: "sampleUsers",
        summary: "Sample user profiles",
        tags: ["mockups"],
        params: [
          p("limit", "integer", 3, { description: "Number of users" }),
        ],
      },
      { path: "/quotes/random", operationId: "randomQuote", summary: "A random quote", tags: ["quotes"], params: [] },
    ],
  },
  {
    slug: "zenquotes",
    name: "ZenQuotes",
    description: "Inspirational quotes with authors: a quote of the day, a random quote, or a batch of fifty - handy for social media posts.",
    category: "text",
    homepage: "https://docs.zenquotes.io/zenquotes-documentation/",
    baseUrl: "https://zenquotes.io",
    ops: [
      { path: "/api/today", operationId: "quoteOfTheDay", summary: "Quote of the day", tags: ["quotes"], params: [] },
      { path: "/api/random", operationId: "randomQuote", summary: "A random inspirational quote", tags: ["quotes"], params: [] },
      { path: "/api/quotes", operationId: "quoteBatch", summary: "A batch of 50 quotes", tags: ["quotes"], params: [] },
    ],
  },
  {
    slug: "timeapi-io",
    name: "TimeAPI.io World Time",
    description: "Current local time and timezone details for any timezone or map location - useful for scheduling posts and sends across regions.",
    category: "tools",
    homepage: "https://timeapi.io/swagger/index.html",
    baseUrl: "https://timeapi.io",
    ops: [
      {
        path: "/api/time/current/zone",
        operationId: "timeInZone",
        summary: "Current local time in a timezone",
        tags: ["time"],
        params: [
          p("timeZone", "string", "Europe/Lisbon", { required: true, description: "Timezone name, e.g. Europe/Lisbon, America/New_York" }),
        ],
      },
      {
        path: "/api/timezone/zone",
        operationId: "zoneInfo",
        summary: "UTC offset and daylight-saving details of a timezone",
        tags: ["time"],
        params: [
          p("timeZone", "string", "Europe/Lisbon", { required: true, description: "Timezone name" }),
        ],
      },
      {
        path: "/api/timezone/coordinate",
        operationId: "zoneAtCoordinates",
        summary: "Timezone and local time at map coordinates",
        tags: ["time"],
        params: [
          p("latitude", "number", 38.72, { required: true, description: "Latitude" }),
          p("longitude", "number", -9.14, { required: true, description: "Longitude" }),
        ],
      },
      { path: "/api/timezone/availabletimezones", operationId: "listZones", summary: "All timezone names", tags: ["time"], params: [] },
    ],
  },
  {
    slug: "france-jours-feries",
    name: "French Public Holidays",
    description: "Official French government calendar of public holidays for mainland France and overseas territories, by year.",
    category: "data",
    homepage: "https://calendrier.api.gouv.fr/jours-feries/",
    baseUrl: "https://calendrier.api.gouv.fr",
    ops: [
      {
        path: "/jours-feries/{zone}/{year}.json",
        operationId: "holidaysForYear",
        summary: "French public holidays in a given year",
        tags: ["holidays"],
        params: [
          p("zone", "string", "metropole", { in: "path", description: "metropole (mainland), alsace-moselle, guadeloupe, guyane, martinique, mayotte, la-reunion..." }),
          p("year", "integer", 2027, { in: "path", description: "Year" }),
        ],
      },
    ],
  },
  {
    slug: "german-feiertage",
    name: "German Public Holidays (Feiertage)",
    description: "Public holidays in Germany for any year, for the whole country or a single federal state.",
    category: "data",
    homepage: "https://feiertage-api.de/",
    baseUrl: "https://feiertage-api.de",
    ops: [
      {
        path: "/api/",
        operationId: "holidaysForState",
        summary: "Public holidays in one German state for a year",
        tags: ["holidays"],
        params: [
          p("jahr", "integer", 2027, { required: true, description: "Year" }),
          p("nur_land", "string", "BY", { required: true, description: "State code: BW, BY, BE, BB, HB, HH, HE, MV, NI, NW, RP, SL, SN, ST, SH, TH or NATIONAL" }),
        ],
      },
    ],
  },
  {
    slug: "openplz",
    name: "OpenPLZ Postcodes (Germany, Austria, Switzerland)",
    description: "Look up towns by postcode, or postcodes by town name, in Germany, Austria and Switzerland - useful for local targeting and address checks.",
    category: "places",
    homepage: "https://www.openplzapi.org/en/",
    baseUrl: "https://openplzapi.org",
    ops: [
      {
        path: "/de/Localities",
        operationId: "germanPostcode",
        summary: "German towns for a postcode",
        tags: ["postcodes"],
        params: [
          p("postalCode", "string", "10115", { required: true, description: "German postcode (5 digits)" }),
        ],
      },
      {
        path: "/de/Localities",
        operationId: "germanTown",
        summary: "Postcodes of a German town",
        tags: ["postcodes"],
        params: [
          p("name", "string", "Berlin", { required: true, description: "Town name" }),
        ],
      },
      {
        path: "/at/Localities",
        operationId: "austrianPostcode",
        summary: "Austrian towns for a postcode",
        tags: ["postcodes"],
        params: [
          p("postalCode", "string", "1010", { required: true, description: "Austrian postcode (4 digits)" }),
        ],
      },
      {
        path: "/ch/Localities",
        operationId: "swissPostcode",
        summary: "Swiss towns for a postcode",
        tags: ["postcodes"],
        params: [
          p("postalCode", "string", "8001", { required: true, description: "Swiss postcode (4 digits)" }),
        ],
      },
    ],
  },
  {
    slug: "us-census-geocoder",
    name: "US Census Geocoder",
    description: "Turn a US street address into map coordinates, or find the state, county and census area for a point - useful for local campaigns and territory planning.",
    category: "places",
    homepage: "https://geocoding.geo.census.gov/geocoder/Geocoding_Services_API.html",
    baseUrl: "https://geocoding.geo.census.gov",
    ops: [
      {
        path: "/geocoder/locations/onelineaddress",
        operationId: "geocodeAddress",
        summary: "Coordinates of a US street address",
        tags: ["geocoding"],
        params: [
          p("address", "string", "1600 Pennsylvania Ave NW, Washington, DC", { required: true, description: "Full US street address" }),
          p("benchmark", "string", "Public_AR_Current", { required: true, description: "Always Public_AR_Current" }),
          p("format", "string", "json", { required: true, description: "Always json" }),
        ],
      },
      {
        path: "/geocoder/geographies/coordinates",
        operationId: "areasAtPoint",
        summary: "State, county and census areas at US coordinates",
        tags: ["geocoding"],
        params: [
          p("x", "number", -77.0365, { required: true, description: "Longitude" }),
          p("y", "number", 38.8977, { required: true, description: "Latitude" }),
          p("benchmark", "string", "Public_AR_Current", { required: true, description: "Always Public_AR_Current" }),
          p("vintage", "string", "Current_Current", { required: true, description: "Always Current_Current" }),
          p("format", "string", "json", { required: true, description: "Always json" }),
        ],
      },
    ],
  },
  {
    slug: "france-geoplateforme-geocoding",
    name: "French Address Search (Géoplateforme)",
    description: "Official French address search: find the coordinates of any address in France, or the address at given coordinates.",
    category: "places",
    homepage: "https://geoservices.ign.fr/documentation/services/services-geoplateforme/geocodage",
    baseUrl: "https://data.geopf.fr",
    ops: [
      {
        path: "/geocodage/search",
        operationId: "searchAddress",
        summary: "Find a French address and its coordinates",
        tags: ["geocoding"],
        params: [
          p("q", "string", "8 bd du port", { required: true, description: "Address text" }),
          p("limit", "integer", 3, { description: "Maximum number of results" }),
        ],
      },
      {
        path: "/geocodage/reverse",
        operationId: "addressAtPoint",
        summary: "Nearest French address to coordinates",
        tags: ["geocoding"],
        params: [
          p("lon", "number", 2.3522, { required: true, description: "Longitude" }),
          p("lat", "number", 48.8566, { required: true, description: "Latitude" }),
          p("limit", "integer", 1, { description: "Maximum number of results" }),
        ],
      },
    ],
  },
  {
    slug: "norway-address-search",
    name: "Norwegian Address Search (Kartverket)",
    description: "Official Norwegian address register: search street addresses or list addresses in a postcode, with coordinates.",
    category: "places",
    homepage: "https://ws.geonorge.no/adresser/v1/",
    baseUrl: "https://ws.geonorge.no",
    ops: [
      {
        path: "/adresser/v1/sok",
        operationId: "searchAddress",
        summary: "Search Norwegian addresses",
        tags: ["geocoding"],
        params: [
          p("sok", "string", "Karl Johans gate 1", { required: true, description: "Address text" }),
          p("treffPerSide", "integer", 3, { description: "Results per page" }),
        ],
      },
    ],
  },
  {
    slug: "swiss-geo-search",
    name: "Swiss Location Search (geo.admin.ch)",
    description: "Official Swiss federal map search: find towns, postcodes and addresses in Switzerland with their coordinates.",
    category: "places",
    homepage: "https://api3.geo.admin.ch/services/sdiservices.html#search",
    baseUrl: "https://api3.geo.admin.ch",
    ops: [
      {
        path: "/rest/services/api/SearchServer",
        operationId: "searchLocations",
        summary: "Find Swiss places, postcodes and addresses",
        tags: ["geocoding"],
        params: [
          p("searchText", "string", "Bern", { required: true, description: "Place name, postcode or address" }),
          p("type", "string", "locations", { required: true, description: "Always locations" }),
          p("limit", "integer", 3, { description: "Maximum number of results" }),
        ],
      },
    ],
  },
  {
    slug: "itunes-lookup",
    name: "Apple App Store Lookup",
    description: "Look up an app in Apple's App Store by its ID: name, developer, rating, number of reviews, price, description and screenshots.",
    category: "business",
    homepage: "https://performance-partners.apple.com/search-api",
    baseUrl: "https://itunes.apple.com",
    ops: [
      {
        path: "/lookup",
        operationId: "appDetails",
        summary: "Details, rating and review count of an App Store app",
        tags: ["apps"],
        params: [
          p("id", "integer", 284882215, { required: true, description: "App Store ID (the number after 'id' in the app's link)" }),
          p("country", "string", "us", { description: "Two-letter store country code" }),
        ],
      },
    ],
  },
];
