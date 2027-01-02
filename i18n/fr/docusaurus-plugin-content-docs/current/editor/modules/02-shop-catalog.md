---
title: Produits et catégories
description: Ajouter des produits et construire l'arborescence des catégories de produits dans le module Shop/Products.
sidebar_position: 2
---

# Produits et catégories

L'onglet **Produits** liste tous les produits de la boutique, et l'onglet **Catégories** construit l'arborescence des catégories. Les deux onglets se trouvent dans **Modules** > **Boutique/Produits**.

![Onglet Products avec le bouton Add product, les filtres, la recherche et la liste de produits](/img/manual/fr/shop-catalog/01-products.webp)

## Ajouter un produit {/* #add-a-product */}
1. Ouvrez **Modules** > **Boutique/Produits** et choisissez l'onglet **Produits**.
2. Cliquez sur **Créer un nouveau produit**.
3. Remplissez les champs du produit. **N° de commande** et **Produit** sont obligatoires.
4. Sélectionnez au moins une catégorie dans **Catégorie de produit**.
5. Sélectionnez des images et des fichiers dans le centre de fichiers.
6. Cliquez sur **Enregistrer & fermer**.

## Liste de produits {/* #product-list */}
- Utilisez les deux boutons de statut pour afficher les produits actifs, les produits inactifs ou les deux.
- Saisissez dans le champ de recherche et cliquez sur le bouton de recherche pour filtrer par numéro de commande, modèle, nom de produit, tag, prix ou description.
- Choisissez le nombre de produits par page dans le sélecteur de liste.
- Utilisez le bouton crayon pour modifier un produit, le bouton œil pour basculer sa visibilité et le bouton de suppression pour le retirer.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Order number | Numéro de produit obligatoire, unique parmi les produits de la même langue. |
| Model/type | Nom de modèle ou de type facultatif. |
| Language | Langue du produit lorsque **Support linguistique frontend** est actif. |
| Product | Nom de produit obligatoire affiché dans les listes, le titre de page et les e-mails. |
| Additional | Deuxième ligne de nom facultative. |
| Weight | Poids du produit dans l'unité définie dans l'onglet **Préférences**. |
| Inventory | Compte de stock. Les commandes le réduisent sauf si la réduction du stock est désactivée dans les préférences. |
| Unit | Unité de vente affichée avec le prix. |
| Price | Prix du produit. |
| Gross | Désactivé : saisissez le prix hors TVA. Activé : saisissez le prix TTC. |
| VAT | Taux de TVA du produit. |
| e.g. size | Zone de texte de l'option 1. La première ligne est le titre de la liste déroulante. |
| e.g. color | Zone de texte de l'option 2. Utilise le même format de ligne que l'option 1. |
| Short description | Texte teaser pour les listes de produits et meta description de secours. |
| Description | Texte complet du produit dans l'éditeur WYSIWYG. |
| Product info 1 | Champ de texte brut supplémentaire. |
| Product info 2 | Champ de texte brut supplémentaire. |
| Image | Images du produit issues du centre de fichiers. La première image est l'image de liste. |
| Caption | Lignes de légende pour les images sélectionnées. |
| Files | Fichiers téléchargeables sélectionnés dans le centre de fichiers. |
| Description | Lignes de légende pour les fichiers sélectionnés. |
| Product link | URL externe facultative du produit. |
| Product category | Une ou plusieurs catégories de boutique pour le produit. |
| Tag (*,*) | Tags séparés par des virgules. |
| Order on request | Remplace le bouton de panier par un lien de demande. Saisissez le lien dans **URL de demande**. |
| Status | **Activé** active le produit. |
| List under "All products" | Affiche le produit sans filtre de catégorie actif. |
| Product detail overwrites metadata | Les données du produit remplacent les métadonnées de l'article sur la page de détail. |
| Allow Social Sharing | Ajoute des données produit OpenGraph à la page de détail. |
| Save entry as duplicate | Stocke une copie du produit. Affiché uniquement lors de la modification. |

## Ajouter une catégorie {/* #add-a-category */}
1. Choisissez l'onglet **Catégories** et cliquez sur **Créer une nouvelle catégorie**.
2. Saisissez le nom de la catégorie dans **Catégorie**.
3. Sélectionnez le parent dans **Sous-catégorie de**, ou laissez vide pour une catégorie de premier niveau.
4. Remplissez **Texte** et **Classifier**.
5. Laissez **Activé** activé et cliquez sur **Enregistrer & fermer**.

Les catégories prennent en charge un seul niveau d'imbrication. Une catégorie ne peut être l'enfant que d'une catégorie de premier niveau. Les noms de catégorie doivent être uniques.

:::warning
Supprimer une catégorie supprime aussi ses sous-catégories.
:::

:::note
Les catégories inactives et supprimées disparaissent de la sélection de produit et des listes du frontend.
:::

:::tip
Les lignes d'option utilisent le format `Description|price|suffix`. Voir [Préférences de la boutique](04-shop-options.md) pour les règles des options.
:::

:::note
Les produits sans catégorie active s'affichent tout de même lorsque **Lister sous "Tous les produits"** est activé.
:::

:::note
Les tailles d'image de produit proviennent du modèle de la boutique, pas des champs du produit.
:::

:::note
Seule la première image apparaît dans les listes de produits. La vue de détail affiche toutes les images.
:::

:::note
L'action de suppression masque un produit. Elle ne retire pas l'enregistrement de la base de données.
:::

## Étapes suivantes {/* #next-steps */}
- Lire la présentation du module : [Boutique/Produits](01-shop.md).
- Consulter les commandes entrantes : [Commandes](03-shop-ordering.md).
- Définir la devise, la TVA et la livraison : [Préférences de la boutique](04-shop-options.md).
