---
title: Boutique/Produits
description: Gérer les produits, catégories, commandes et préférences de la boutique depuis le module Shop/Products.
sidebar_position: 1
---

# Boutique/Produits

Le module Shop/Products ajoute une petite boutique en ligne à phpwcms. Il contient les produits et catégories, un panier et un paiement, des e-mails de commande et un backend de commandes. Ouvrez **Modules** dans le menu principal et choisissez **Boutique/Produits**. Le module est disponible lorsque votre groupe d'utilisateurs a accès à la boutique.

![Backend Shop/Products avec les onglets Orders, Products, Categories et Preferences](/img/manual/fr/shop/01-shop.webp)

## Onglets du backend {/* #backend-tabs */}
La page du module s'intitule **Boutique/Produits** et comporte quatre onglets. L'onglet **Commandes** s'ouvre en premier.

| Onglet | Rôle |
| --- | --- |
| Orders | Consulter les commandes entrantes, ouvrir les détails d'une commande, changer le statut de la commande, écrire au client et supprimer des commandes. |
| Products | Créer et modifier des produits, y compris les prix, le stock, les descriptions, les images, les fichiers et les options. |
| Categories | Construire l'arborescence des catégories de produits. |
| Preferences | Définir la devise, les taux de TVA, les adresses e-mail, la livraison, les remises, les méthodes de paiement, les conditions et l'accès API. |

:::note
Les produits, catégories, commandes et préférences restent dans la même page de module.
:::

## Principes du frontend {/* #frontend-basics */}
1. Créez les pages pour la boutique, la liste de produits et le panier.
2. Ouvrez **Articles** et modifiez l'article qui affiche la boutique.
3. Ajoutez la partie de contenu **Plug-in** et sélectionnez le module de boutique.
4. Choisissez l'**Action de la boutique** pour la page : **Liste des catégories**, **Catégorie unique**, **Liste des produits**, **Panier / commande** ou **Petit panier**.
5. Définissez **Cible boutique** et **Cible panier** dans l'onglet **Préférences** sur les ID de page ou les URL de vos pages de boutique et de panier.

Une page de boutique affiche le menu des catégories, une liste ou un détail de produit, ou le panier et le paiement. Plusieurs parties de contenu de boutique sur la même page utilisent le modèle et les paramètres de la première.

:::note
Les liens de catégorie et de produit utilisent la page **Cible boutique**. Les liens de panier utilisent la page **Cible panier**.
:::

:::note
Le panier est conservé dans la session du visiteur et est vidé lorsque la session se termine.
:::

## Méthodes de paiement {/* #payment-methods */}
Le paiement propose les méthodes activées dans l'onglet **Préférences**. Par défaut, les six méthodes sont activées :

- **PayPal**
- **Carte de crédit**
- **Paiement d'avance**
- **Paiement à la livraison**
- **Facture**
- **Comptant**

Le module n'a pas de passerelle de paiement. Il enregistre la méthode sélectionnée dans la commande et l'inclut dans les e-mails de commande. Tout paiement en ligne par carte ou PayPal nécessite une intégration séparée.

:::note
Les numéros de commande et les valeurs de statut sont définis lorsqu'une commande est créée et modifiés dans l'onglet **Commandes**.
:::

## Étapes suivantes {/* #next-steps */}
- Ajouter des produits et construire l'arborescence des catégories : [Produits et catégories](02-shop-catalog.md).
- Consulter et traiter les commandes : [Commandes](03-shop-ordering.md).
- Définir les paramètres de la boutique et les options de la partie de contenu : [Préférences de la boutique](04-shop-options.md).
