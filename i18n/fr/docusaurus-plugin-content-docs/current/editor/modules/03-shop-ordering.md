---
title: Commandes
description: Consulter les commandes entrantes, ouvrir les détails d'une commande et changer son statut dans le module Shop/Products.
sidebar_position: 3
---

# Commandes

L'onglet **Orders** liste toutes les commandes ouvertes du module Shop/Products. Ouvrez une commande pour voir l'adresse du client, les produits commandés, les totaux, la méthode de paiement sélectionnée et les deux e-mails de commande stockés. L'onglet s'ouvre en premier lorsque vous sélectionnez **Modules** > **Shop/Products**.

![Page Shop/Products avec l'onglet Orders ouvert et une liste de commandes vide](/img/manual/fr/shop-ordering/01-orders.webp)

## Consulter et traiter les commandes {/* #view-and-handle-orders */}
1. Ouvrez **Modules** > **Shop/Products**. L'onglet **Orders** est actif.
2. Lisez la liste des commandes. Les commandes sont triées par date, de la plus récente à la plus ancienne.
3. Cliquez sur le bouton crayon d'une ligne de commande pour ouvrir **Order details**.
4. Vérifiez l'adresse, les positions de la commande, les totaux et les e-mails stockés.
5. Utilisez les boutons de statut pour mettre à jour la commande.

## Colonnes de la liste des commandes {/* #order-list-columns */}
| Colonne | Contenu |
| --- | --- |
| ord# | Numéro de commande. Un drapeau de langue apparaît lorsque la prise en charge des langues est activée. |
| date | Date et heure de la commande. |
| customer | Nom du client. |
| net total | Total de la commande hors TVA. |
| gross total | Total de la commande TTC. |
| pay by | Méthode de paiement choisie lors du paiement. |

## Actions de ligne {/* #row-actions */}
| Action | Rôle |
| --- | --- |
| Edit order | Ouvre la page de détail de la commande. |
| Mail to customer | Ouvre votre programme de messagerie avec l'adresse du client et le numéro de commande comme objet. |
| Delete | Clôt la commande. La ligne de commande est conservée dans la base de données. |

## Détail de la commande {/* #order-detail */}
Le détail de la commande affiche l'adresse de facturation, y compris les champs de paiement personnalisés, le tableau des positions avec les prix, les lignes de total et les deux e-mails de commande. Les e-mails restent lisibles après l'envoi.

Utilisez les boutons de statut pour marquer la commande :

| Bouton de statut | Signification |
| --- | --- |
| Paid | Paiement reçu. |
| Sent/Picked up | Marchandise envoyée ou retirée. |
| Completed | Commande terminée. |
| Return | Marchandise retournée. |

Une nouvelle commande commence avec le statut **NEW-ORDER**. Les boutons de statut combinent leurs indicateurs, une commande peut donc être payée et envoyée en même temps. Le message **Order status changed.** confirme la mise à jour.

## Étapes de paiement {/* #checkout-steps */}
La partie de contenu **Cart / order** exécute trois étapes :

1. Le visiteur vérifie le panier et ouvre le paiement.
2. Le visiteur remplit l'adresse de facturation, l'e-mail, le téléphone et la méthode de paiement.
3. Le visiteur accepte les **Terms & conditions** et soumet la commande.

Après une soumission réussie, le client voit la confirmation et les deux e-mails de commande sont créés. En cas d'échec, le client voit une section d'erreur avec un repli par e-mail.

:::note
Le panier vit dans la session du visiteur. Il n'a pas de vue backend.
:::

:::note
Le numéro de commande est aléatoire ou suit le **Order number format** défini dans la partie de contenu du panier, par exemple `EN%05s`.
:::

:::note
Les commandes clôturées et archivées n'apparaissent pas dans la liste.
:::

:::note
Les comptes de stock baissent lors d'une commande réussie, sauf si **do NOT reduce inventory on order** est actif dans les préférences.
:::

:::note
Les frais de livraison, les remises et le supplément de petite commande proviennent de l'onglet **Preferences**.
:::

:::note
Le paiement propose toutes les méthodes activées dans l'onglet **Preferences**. Par défaut, les six sont activées : **PayPal**, **Credit card**, **Advance payment**, **Cash on delivery**, **On account** et **Cash**. Le module n'a pas de passerelle de paiement.
:::

:::note
Les e-mails de commande utilisent les objets définis dans le modèle de la boutique et sont envoyés depuis l'adresse **Email sender (From)** des préférences.
:::

## Étapes suivantes {/* #next-steps */}
- Lire la présentation du module : [Boutique/Produits](01-shop.md).
- Gérer les produits et les catégories : [Produits et catégories](02-shop-catalog.md).
- Modifier la livraison, les remises et les méthodes de paiement : [Préférences de la boutique](04-shop-options.md).
