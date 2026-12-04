# Hôtel Bonne Nuit - Labuan Bajo

Availability, prices and booking with Midtrans payment link for Hôtel Bonne Nuit, Labuan Bajo.

Hosted MCP server `https://hotelbonnenuit.com/wp-json/bonnenuit/v1/mcp`, listed in the official MCP registry as `com.hotelbonnenuit/hotel-bonne-nuit`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Infos de l'hôtel** (`tools.hotel_bonne_nuit_get_hotel_info.get`): Infos générales sur l'Hôtel Bonne Nuit (Labuan Bajo, Komodo, Indonésie) : adresse, horaires d'arrivée/départ, équipements, moyens de paiement, politique d'annulation, contact.
- **Types de chambres** (`tools.hotel_bonne_nuit_list_room_types.get`): Liste les 4 types de chambres de l'hôtel (Double bâtiment 1, Triple, Double bâtiment 2, Twin) avec lits, extérieur et capacité.
- **Calendrier des tarifs** (`tools.hotel_bonne_nuit_get_rate_calendar.get`): Calendrier des tarifs : prix exact par nuit (IDR, sans petit-déjeuner) et unités libres de chaque type de chambre, sur une période allant jusqu'à 365 nuits. Utile pour comparer des dates ou trouver les nuits les moins chères. Pour un séjour précis, utiliser ensuite check_availability.
