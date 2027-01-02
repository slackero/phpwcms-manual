---
title: Abonnements à la newsletter
description: Créer et gérer les listes d'abonnement qui regroupent les destinataires de la newsletter.
sidebar_position: 3
---

# Abonnements à la newsletter

Les listes d'abonnement regroupent les destinataires de la newsletter, par exemple une liste par thème ou par langue. Ouvrez **Communication** dans le menu principal et choisissez **Newsletter subscriptions** pour afficher toutes les listes, leurs nombres d'abonnés et leurs actions.

:::note
Seuls les super administrateurs peuvent ouvrir la page. Le menu **Communication** exige aussi des permissions de newsletter dans votre groupe d'utilisateurs.
:::

![Vue d'ensemble des abonnements à la newsletter avec la liste vide et les boutons Create new mailing list](/img/manual/fr/communication-subscriptions/01-subscriptions.webp)

## Liste des abonnements {/* #subscription-list */}
La carte **Overview Newsletter subscriptions** liste chaque liste. Lorsqu'aucune liste d'abonnement n'existe encore, la carte reste vide.

- La ligne **All subscriptions** est présente lorsqu'au moins une liste d'abonnement existe et affiche le nombre total d'abonnés.
- Chaque autre ligne affiche le nom de l'abonnement, le nombre d'**Subscribers** et les actions de la liste.

Chaque ligne de liste propose ces actions :

- Le bouton crayon ouvre le formulaire **Edit newsletter subscription**.
- Le bouton œil bascule la liste entre active et inactive. Un œil vert signifie active ; un œil de couleur avertissement signifie inactive.
- Le bouton corbeille supprime la liste.

:::note
L'état actif d'une liste contrôle si les visiteurs peuvent la choisir dans le formulaire d'abonnement à la newsletter sur le site web.
:::

:::note
Un numéro de newsletter n'est envoyé qu'aux abonnements sélectionnés dans son champ **Subscription**. **All subscriptions** envoie à chaque abonné vérifié.
:::

## Créer une liste d'abonnement {/* #create-a-subscription-list */}
1. Ouvrez **Communication** et choisissez **Newsletter subscriptions**.
2. Cliquez sur **Create new mailing list**.
3. Le formulaire **Add newsletter subscription** s'ouvre. Saisissez **Name**.
4. Saisissez **Info** pour la description de la liste affichée aux abonnés.
5. Cliquez sur **Add newsletter subscription** pour stocker la liste, ou sur **Cancel** pour revenir à la vue d'ensemble sans enregistrer.

## Modifier une liste d'abonnement {/* #edit-a-subscription-list */}
1. Cliquez sur le bouton crayon d'une liste ou sur le nom de la liste. Le formulaire **Edit newsletter subscription** s'ouvre.
2. Modifiez **Name** ou **Info**.
3. Cliquez sur **Save subscription**.

## Supprimer une liste d'abonnement {/* #delete-a-subscription-list */}
1. Cliquez sur le bouton corbeille d'une liste qui n'a pas d'abonnés.
2. Confirmez la question **Delete mailing list**.

Une liste qui a encore des abonnés ne peut pas être supprimée. Son bouton corbeille est désactivé et affiche l'indication **Mailing list cannot be deleted because subscribers exist**. Retirez les abonnés de la liste ou supprimez d'abord les abonnés.

## Étapes suivantes {/* #next-steps */}
- Rédiger et envoyer un numéro : [Newsletter](01-newsletter.md).
- Gérer les destinataires d'une liste : [Abonnés à la newsletter](02-subscribers.md).
- Ajouter le formulaire d'abonnement à une page : [Partie de contenu Newsletter](../content-parts/27-newsletter-cp.md).
