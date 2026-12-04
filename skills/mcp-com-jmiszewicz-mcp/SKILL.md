# jmiszewicz - wycena i zapytania o strone internetowa

Wycena strony internetowej, brief projektu i wyslanie zapytania do pracowni jmiszewicz.

Hosted MCP server `https://jmiszewicz.com/mcp`, listed in the official MCP registry as `com.jmiszewicz/mcp`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Wycena strony** (`tools.mcp_estimatewebsite.get`): Orientacyjna wycena w modelu jmiszewicz (lustro konfiguratora https://jmiszewicz.com/oferta/). Tylko liczy - nic nie zapisuje i nie wysyła. Zwraca widełki PLN netto, pozycje, zawartość pakietu (includes), a gdy format nie jest podany - rekomendację z uzasadnieniem (reason). Formaty: start (Strona na start: 1 strona), firmowa i marka (do 5 stron w cenie, ze stroną główną; każda kolejna +350 zł) - do pakietów doliczane moduły (moduł zawarty w pakiecie nie jest doliczany); landing (od 700 zł) i ewizytowka (wizytówka cyfrowa, od 300 zł) - cena „od", BEZ modułów; narzedzie = strona funkcyjna (kalku
