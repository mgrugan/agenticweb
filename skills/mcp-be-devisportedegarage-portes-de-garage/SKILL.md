# Devisportedegarage.be

Calculez le prix d'une porte de garage sectionnelle sur mesure en Belgique et obtenez un devis PDF.

Hosted MCP server `https://api.devisportedegarage.be/mcp/garage`, listed in the official MCP registry as `be.devisportedegarage/portes-de-garage`. Screened 2026-12-21: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Prijs garagepoort berekenen** (`tools.portes_de_garage_garage_get_price.get`): Berekent de prijs (excl. btw) van een sectionale garagepoort, inclusief levering, plaatsing en opmeting, op basis van afmetingen, paneel, textuur, RAL-kleur en opties. Gebruik dit wanneer de gebruiker vraagt wat een garagepoort kost.
- **Opties garagepoort** (`tools.portes_de_garage_garage_get_options.get`): Geeft de beschikbare panelen, texturen en RAL-kleuren van een sectionale garagepoort. Een poort tot 5000 mm breed EN tot 3000 mm hoog is residentieel; breder dan 5000 mm (max. 8000) OF hoger dan 3000 mm (max. 5000) is industrieel, en daarvoor is enkel het paneel "U-line microline" beschikbaar. Geef breedte en hoogte mee om enkel de opties voor die afmetingen te krijgen. Standaardkleuren zijn goedkoper dan andere RAL-kleuren en verschillen per type poort. Gebruik dit voor je de gebruiker een paneel, textuur of kleur laat kiezen.
- **Regio garagepoort controleren** (`tools.portes_de_garage_garage_get_regions.get`): Geeft aan in welke regio's we garagepoorten leveren en plaatsen: heel België (Vlaanderen, Wallonië en Brussel). Geef een regio mee (postcode, gemeente, provincie, gewest of land) om te controleren of we daar plaatsen. Een postcode is het betrouwbaarst; vraag die als de plaats niet herkend wordt.
