# GetEverwear second-hand clothing catalogue

Search unique second-hand branded clothing for sale at GetEverwear (France): pieces, sizes, prices.

Hosted MCP server `https://geteverwear.com/mcp`, listed in the official MCP registry as `com.geteverwear/catalogue`. Screened 2026-12-07: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Chercher des pièces** (`search.catalogue_chercher_pieces.get`): Cherche les pièces EN VENTE du catalogue GetEverwear (vêtements et accessoires de seconde main pour adultes, chaque pièce est unique). Le texte peut être une phrase : taille, pointure, budget (« moins de 80 euros », « 100 euros au total »), état, homme/femme, « pas cher », « nouveautés », et les intentions d'achat (style : chic, sobre, sport, décontracté, vintage, workwear, streetwear, bohème ; occasion : Noël, mariage, bureau, soirée, montagne, plage ; saison : hiver, été, mi-saison) sont reconnus et rendus dans « compris ». Réponse : « statut » vaut « exact » (des pièces portent TOUS les cri
- **Informations de la boutique** (`search.catalogue_infos_boutique.get`): Conditions de la boutique lues dans la configuration du site : livraison (pays livrés, modes publiés - liste partielle -, délais, prix « à partir de », livraison offerte, expédition du jour), retours (délai de rétractation, frais, étiquette), paiement, programme de fidélité, certificat d'authenticité, avec les réponses de la FAQ et les liens des pages officielles. N'affirmez rien que cet outil ou ces pages ne disent pas.
- **Lister les rayons** (`search.catalogue_lister_rayons.get`): Arborescence des rayons du catalogue qui contiennent des pièces en vente (Femmes, Hommes...), avec le nombre de pièces disponibles et le lien de chaque rayon.
