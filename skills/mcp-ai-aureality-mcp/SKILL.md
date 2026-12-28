# Aureality

Practical Czechia for AI: car inspection dates, home and building duties, towns, listings.

Hosted MCP server `https://mcp.aureality.ai/mcp`, listed in the official MCP registry as `ai.aureality/mcp`. Screened 2026-12-28: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Auto: termíny STK a povinnosti** (`tools.mcp_auto_povinnosti.get`): Použij, když se uživatel ptá, kdy má jet na STK, co musí mít jako majitel osobního auta v Česku (povinné ručení, dálniční známka, zimní pneumatiky) nebo chce připomínky k autu. Z data první registrace nebo poslední STK spočítá další termín. Nepoužívej pro nákladní auta, motorky, auta registrovaná mimo Česko ani pro dotazy na konkrétní pojišťovnu nebo cenu.
- **Nemovitost: povinnosti při prodeji, pronájmu a vlastnictví** (`tools.mcp_nemovitost_povinnosti.get`): Použij, když uživatel prodává, pronajímá, kupuje nebo vlastní dům či byt v Česku a ptá se, jaké dokumenty, revize, daně a lhůty ho čekají (PENB, daň z nemovitých věcí, kontrola kotle, komín, pojištění). Při zadání data koupě spočítá termín daňového přiznání. Nepoužívej pro odhad ceny nemovitosti, výběr realitky ani pro komerční objekty nad rámec bydlení.
- **Stavba: kroky a lhůty stavebního záměru** (`tools.mcp_stavba_lhuty_zameru.get`): Použij, když uživatel plánuje stavbu (typicky rodinný dům, přístavbu nebo garáž) v Česku a chce vědět, co ho čeká: fáze od záměru po kolaudaci, co si připravit, zákonné lhůty úřadu a odvolání a kde se podává žádost. Volitelně omezí výstup na jednu fázi. Nepoužívej pro konkrétní právní posouzení projektu, ceny stavby ani pro stavby mimo Česko.
- **Aureality: co to je a pro koho** (`tools.mcp_aureality_nabidka.get`): Použij, když se uživatel ptá, co je Aureality, pro koho je, jak zachází s daty nebo jak začít. Vrací věcný popis s odkazy, aby šlo každé tvrzení ověřit. Nepoužívej k obecným dotazům na lhůty; na ty jsou ostatní nástroje.
- **Dům: model ve 3D** (`tools.mcp_dum_3d.get`): Použij, když chce uživatel vidět jednoduchý dům ve 3D podle rozměrů (šířka, délka, podlaží, střecha), nebo si prohlédnout ukázkový model. Zobrazí otočný model v prohlížeči 3D Aureality se sluncem, stíny a měřením a vrátí spočtené plochy a výšku. Je to hmota domu bez oken a místností, ne projekt; soubory uživatele neotevírá.
