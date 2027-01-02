---
title: Préférences de la boutique
description: Définir la devise, la TVA, la livraison, les remises, les méthodes de paiement et les options de produit pour la boutique.
sidebar_position: 4
---

# Préférences de la boutique

L'onglet **Préférences** contient tous les paramètres partagés du module Shop/Products : devise, taux de TVA, adresses e-mail, paliers de livraison, suppléments, remises, méthodes de paiement, conditions et accès API. Ouvrez **Modules** > **Boutique/Produits** et choisissez l'onglet **Préférences**.

![Onglet Preferences avec les paramètres de devise, TVA, livraison, remises, méthodes de paiement et conditions](/img/manual/fr/shop-options/01-preferences.webp)

## Modifier les préférences {/* #edit-preferences */}
1. Ouvrez **Modules** > **Boutique/Produits** et choisissez **Préférences**.
2. Modifiez les paramètres dont vous avez besoin.
3. Cliquez sur **Enregistrer & fermer**. Le bouton devient actif après la première modification.
4. Cliquez sur **Bouton reset** pour abandonner les modifications non enregistrées.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Frontend language support | Crée des enregistrements de produit par langue et conserve un panier séparé par langue. |
| Currency | Symbole monétaire utilisé dans les prix et les récapitulatifs. |
| Unit - Weight | Suffixe d'unité de poids. Exemples : `kg`, `oz`, `g`. |
| VAT rates | Taux de TVA proposés sur les produits, un taux par ligne. `0.00`, `7.00` et `19.00` sont fournis par défaut. |
| Email new order (To) | Destinataires des e-mails de nouvelle commande. Séparez plusieurs adresses par `;`. |
| Email sender (From) | Adresse d'expéditeur des e-mails de commande. |
| Shop target | ID de page ou URL de la page de démarrage de la boutique pour les liens de catégorie et de produit. |
| Cart target | ID de page ou URL de la page du panier. |
| Shipping | Mode de livraison et paliers de frais. Voir **Shipping modes** ci-dessous. |
| Self pickup | Autorise le retrait sur place lors du paiement. Activez **Livraison gratuite** pour supprimer les frais de livraison des commandes de retrait. |
| Starting address | Adresse de base pour la livraison à la distance. |
| Low order | Ajoute un supplément aux commandes inférieures au montant net donné. Définissez le seuil, le supplément et la TVA. |
| Inventory | **Ne PAS diminuer le stock lors de la commande** arrête la soustraction du stock après une commande. |
| Discount | Jusqu'à trois paliers, chacun avec pourcentage, montant net minimum et **Livraison gratuite**. Le palier correspondant le plus élevé s'applique. |
| Payment method | Active les méthodes de paiement lors du paiement. Voir **Payment methods** ci-dessous. |
| Terms & conditions | Texte des conditions pour le paiement. Choisissez **Texte brut** ou **HTML** comme format. |
| API | **Autoriser l'accès** active l'API de commandes JSON. L'**Clé d’API** protège les requêtes. |

## Modes de livraison {/* #shipping-modes */}
Choisissez un bouton radio. Chaque mode comporte cinq lignes de palier :

- **Weight, max.** définit les frais selon le poids du panier en kilogrammes.
- **Price, Net** définit les frais selon le sous-total de la commande.
- **Distance (km)** définit les frais selon la distance entre l'**Adresse d'origine** et l'adresse de livraison. Saisissez un titre par palier. Ce mode nécessite une connexion Internet pour rechercher les adresses.

## Méthodes de paiement {/* #payment-methods */}
Activez les méthodes proposées lors du paiement :

- **Paiement d'avance**
- **Paiement à la livraison**
- **Facture**
- **Comptant**

Le formulaire liste aussi **PayPal** et **Carte de crédit** avec **E-mail PayPal** et les marques de cartes prises en charge. Le module stocke ces choix et enregistre la sélection dans la commande, mais il n'a pas de passerelle de paiement. Aucun paiement par carte ou PayPal n'est débité.

## Options de produit {/* #product-options */}
Saisissez les options dans la zone de texte de l'option 1 ou de l'option 2 du formulaire de produit. Chaque zone de texte contient une option par ligne :

- La première ligne est le titre de la liste déroulante, par exemple `Size`.
- Chaque ligne suivante utilise `Description|price|suffix`.

Exemples :

```text
Size
Small|0|S
Large|5.00|L
Gift wrap|=2.50|GIFT
```

- `Description` est le libellé de la liste déroulante.
- `price` est facultatif. `-50.00` soustrait du prix de base, `=99.00` remplace le prix de base, et toute autre valeur s'y ajoute.
- `suffix` est facultatif et est ajouté au numéro de commande du produit dans le panier.
- Sans ligne d'option, le produit saute la liste déroulante.
- Lorsqu'un produit a des options, le visiteur doit choisir une valeur avant de l'ajouter au panier.

## Paramètres de la partie de contenu de boutique {/* #shop-content-part-settings */}
Dans la partie de contenu **Plug-in**, choisissez le module de boutique et remplissez :

| Paramètre | Rôle |
| --- | --- |
| Shop template | Fichier de modèle pour la sortie de la boutique. Laissez vide pour le modèle par défaut. |
| Shop action | **Liste des catégories**, **Catégorie unique**, **Liste des produits**, **Panier / commande** ou **Petit panier**. |
| Action settings | Options pour l'action sélectionnée. |
| Configuration | **Surcharges INI personnalisées** pour le modèle choisi. |

Le panneau **Options de l’action** change avec l'action sélectionnée :

- Actions de catégorie : **Libellé « Tous les produits »**, position, **Afficher le nombre de produits**, **Lister les produits sous la catégorie** et **Trier les produits par**.
- **Catégorie unique** ajoute **ID de catégorie** pour la racine du menu.
- **Liste des produits** ajoute **Taille de vignette**, **Recadrer** et **Lightbox de la vignette**.
- **Panier / commande** ajoute **Format du numéro de commande**, par exemple `EN%05s` ou `RANDOM`.
- **Petit panier** ajoute **URL personnalisée du panier**.

## Étapes suivantes {/* #next-steps */}
- Lire la présentation du module : [Boutique/Produits](01-shop.md).
- Gérer les produits et les catégories : [Produits et catégories](02-shop-catalog.md).
- Consulter les commandes entrantes : [Commandes](03-shop-ordering.md).
