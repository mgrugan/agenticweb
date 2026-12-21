# Elektricien gezocht

Vind een elektricien in België: plaats gratis een aanvraag, max. 3 reacties uit je buurt.

Hosted MCP server `https://elektriciengezocht.com/mcp`, listed in the official MCP registry as `com.elektriciengezocht/elektricien`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Over Elektricien gezocht** (`tools.elektricien_over_het_platform.get`): Hoe Elektricien gezocht werkt, wat het kost (gratis voor de klant), hoe elektriciens gecontroleerd worden, veelgestelde vragen en contactgegevens. Gebruik dit om vragen van de gebruiker over het platform te beantwoorden.
- **Soorten werk opzoeken** (`tools.elektricien_klussen_opzoeken.get`): Lijst van alle klussen waarvoor je een elektricien kan vinden (pannes, nieuwe installaties, keuringen ...), met hun id, de voorgestelde dringendheid en een uitlegpagina. Geef een zoekterm om te filteren, of laat leeg voor de volledige lijst. Kies de klus-id die het best past en geef die aan aanvraag_starten. Past niets, gebruik dan "anders".
- **Uitleg over een klus** (`tools.elektricien_klus_uitleg.get`): Achtergrond over een soort klus (wat een elektricien doet, waar je op let, veelgestelde vragen), van de uitlegpagina's op elektriciengezocht.com. Zonder slug krijg je de lijst van beschikbare pagina's.
- **Een elektricien zoeken** (`tools.elektricien_aanvraag_starten.get`): Geeft een link naar het aanvraagformulier op elektriciengezocht.com met de klus, postcode en dringendheid al ingevuld. Geef die link aan de gebruiker of open hem in de browser. De gebruiker vult daar zelf de beschrijving, naam, adres en e-mail in en bevestigt de aanvraag via een mail; daarna reageren maximaal 3 elektriciens uit de buurt. Gratis en vrijblijvend.
- **Vervolgvragen voor een klus** (`tools.elektricien_vragen_voor_klus.get`): De vervolgvragen die bij een soort werk horen (bv. wat er precies stuk is, type woning), met de toegelaten antwoorden. Nodig voor aanvraag_plaatsen. Geef een klus-id uit klussen_opzoeken of een categorie; zonder argumenten krijg je de lijst van categorieën (nodig voor klus "anders").
