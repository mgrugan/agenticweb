# firmy.ai: Polish company and person registers (KRS, CEIDG) for AI agents

Polish companies and people: KRS, CEIDG, financials, boards, VAT, sanctions. Free, no API key.

Hosted MCP server `https://firmy.ai/mcp`, listed in the official MCP registry as `ai.firmy/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Szukaj firm** (`developer.mcp_search_companies.search`): Wyszukuje polskie spółki z KRS po nazwie, NIP, KRS lub REGON, opcjonalnie z filtrem miasta. Zwraca identyfikator KRS, nazwę, NIP, REGON, miasto, formę prawną, status i link firmy.ai. Gdy masz już dokładny KRS, NIP albo REGON, wywołaj od razu get_company. Koszt w trybie Pro: 0 operacji. Przykład: {"query": "CD Projekt", "city": "Warszawa"}.
- **Szukaj osób** (`developer.mcp_search_persons.search`): Wyszukuje osoby pełniące obecnie lub w przeszłości funkcje w spółkach z KRS po imieniu i nazwisku. Zwraca publiczny identyfikator "p-…" do użycia w get_person, liczbę powiązań z firmami i adres strony. Nie obsługuje wyszukiwania po PESEL ani po dacie urodzenia. Koszt w trybie Pro: 0 operacji. Przykład: {"query": "Jan Kowalski"}.
- **Ranking firm** (`developer.mcp_rank_companies.get`): Zwraca ranking polskich spółek ze złożonymi sprawozdaniami finansowymi według wybranej miary: revenue, profit, growth, margin, altman lub valuation (opcjonalnie dla jednego miasta). Użyj dla pytań o największe, najbardziej zyskowne lub najszybciej rosnące firmy; dla porównania konkretnych spółek wywołaj get_company. Koszt w trybie Pro: 0 operacji. Przykład: {"metric": "revenue", "city": "Gdańsk", "limit": 10}.
- **Tryb i konto** (`developer.mcp_get_account.get`): Zwraca aktywny tryb połączenia (darmowy albo Pro), status logowania, liczbę darmowych wywołań, które zostały dzisiaj, cenę kolejnych oraz krótką instrukcję użycia serwera. 100 wywołań na dobę za darmo, kolejne płatne (x402, MPP). Tryb darmowy (bez konta) czyta pamięć serwisu (brak = "missing"/AUTH_REQUIRED); "id" to KRS, NIP, REGON, adres firmy.ai lub "p-…"; bez identyfikatora zacznij od search_companies. Użyj na początku rozmowy, gdy chcesz sprawdzić, czy brakujące sekcje da się dociągnąć na żądanie. Koszt: 0 operacji; nie zmniejsza dziennego limitu. Przykład: {}.
