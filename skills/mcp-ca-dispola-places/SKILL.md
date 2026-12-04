# Dispolà

Same-day appointment openings in Quebec: hair, nails, massage, physio. No account needed.

Hosted MCP server `https://dispola.ca/mcp`, listed in the official MCP registry as `ca.dispola/places`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Chercher des places libres** (`tools.places_chercher_places.get`): Cherche les places libres d'une ville, par catégorie, jour, moment et quartier, et au besoin par condition de santé ou par clientèle (commerces Dispolà Pro qui l'ont cochée). Rend l'établissement, le quartier, le service, l'heure, la durée, le prix et le lien pour réserver. Avec une catégorie, rend aussi sur_demande : des commerces sans réservation en ligne, avec des moments estimés à confirmer. / Finds open appointment spots in a city, by category, day, time of day and neighbourhood, optionally by health condition or clientele, with the booking link. With a category, also returns sur_demande:
- **Catégories et villes** (`tools.places_categories_et_villes.get`): Les villes, les catégories et leurs services, avec le nombre de places libres par ville et par catégorie d'ici 7 jours. / Cities, categories and services, with the number of open spots per city and category over the next 7 days.
- **Attributs des commerces** (`tools.places_attributs.get`): Les attributs qu'on peut demander pour une catégorie (techniques, hygiène, langues, accès, genres des pros, paiement, dossiers CNESST ou SAAQ), avec combien de commerces les ont remplis. Passe-les ensuite dans exige ou prefere de chercher_places. Sans catégorie : la couche commune. / Attributes you can filter on for a category, with how many businesses filled each one; pass them to chercher_places in exige or prefere.
- **Lien d'alerte texto** (`tools.places_lien_alerte_texto.get`): Construit le lien du formulaire prérempli d'alerte texto quand aucune place ne convient. La personne l'ouvre, entre elle-même son cellulaire et consent aux textos ; l'outil ne soumet rien. / Builds a prefilled text alert form link; the person enters their own number and consents. The tool submits nothing.
