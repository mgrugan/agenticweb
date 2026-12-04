# Bee Wholesale - outils du revendeur

Prix de gros de la fripe, correspondances de tailles et calcul de marge Vinted, par Bee Wholesale.

Hosted MCP server `https://eckiwsdwbueqrlsymjqh.supabase.co/functions/v1/outils-revendeur`, listed in the official MCP registry as `com.bee-wholesale/outils-revendeur`. Screened 2026-12-04: not on malware or phishing blocklists, no instructions aimed at the AI, no requests for secrets, read-only tools only, each tool below called live and its answer scanned.

## Actions

- **Baromètre des prix de la fripe en gros** (`tools.outils_revendeur_barometre_prix_fripe.get`): Donne les prix de gros de la fripe relevés en France par Bee Wholesale (relevé du 16 octobre 2026, 16 vendeurs, 54 prix) : prix médian, fourchette, nombre d'offres et de vendeurs, par format (lot trié au kilo, ballot de 25 à 50 kg, box ou lot de marque à la pièce, lot à la pièce sans marque, vrac et déstockage, vintage). À utiliser pour « combien coûte un kilo de fripe en gros », « prix d'un ballot de vêtements » ou « prix d'une pièce de marque dans un lot ». Avec details=true ou une recherche, ajoute les offres relevées (libellé, grade, prix ramené au kilo ou à la pièce, sans nom de vendeur).
- **Correspondance des tailles par marque** (`tools.outils_revendeur_correspondance_tailles.get`): Donne les tableaux de tailles publiés dans les guides des tailles de Bee Wholesale : mesures du corps en centimètres et équivalences US, UK, EU, FR et W/L pour 19 marques souvent revendues en friperie (Levi's, Carhartt, Ralph Lauren, Nike, Adidas, The North Face, Tommy Hilfiger, Lacoste, Champion, Columbia, Dickies, Patagonia, Calvin Klein, Guess, True Religion, Kappa, Barbour, Stone Island, Hugo Boss) et des tableaux toutes marques (US / EU, homme, femme). Sans marque ni taille, renvoie la liste des marques et des tableaux. Avec une marque, renvoie ses tableaux ; avec une taille (par exemple 
