# com.hotels-toulon-mer/booking

Hôtel-Rooftop Les Voiles, Toulon Mourillon : disponibilités, tarifs réels et table au rooftop.

Hosted MCP server `https://hotels-toulon-mer.com/mcp`, listed in the official MCP registry as `com.hotels-toulon-mer/booking`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Chercher une réponse sur l’hôtel** (`tools.booking_search.search`): Cherche une réponse dans ce que l’hôtel dit de lui-même : arrivée et départ, ce qui est compris dans le prix, les chambres, le rooftop, les conditions d’annulation, les animaux, la privatisation. Rend des extraits avec un identifiant ; `fetch` en donne le texte entier. Ne contient ni prix ni disponibilité.
- **Décrire l’hôtel** (`tools.booking_get_property_details.get`): Tout ce qu’il faut savoir pour DÉCRIRE l’Hôtel-Rooftop Les Voiles à un client (ou le Best Western Plus La Corniche avec `property_id: "corniche"`) : situation, étoiles, horaires d’arrivée et de départ, équipements compris (et ce qui ne l’est pas), petit-déjeuner, rooftop, catégories de chambres, conditions tarifaires et taxe de séjour. Ne contient ni prix ni disponibilité : ceux-ci viennent de `create_booking_session`.
- **Voir les hôtels** (`tools.booking_list_properties.get`): Les hôtels vendus par ce serveur, avec leur identifiant (`property_id`), leur adresse, et ce qu’un agent peut y faire (réserver et payer, ou seulement préparer la réservation).
