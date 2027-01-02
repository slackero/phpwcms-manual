---
title: Calendrier
description: Gérer les événements datés et les règles de répétition dans le module calendrier et les afficher sur le frontend.
sidebar_position: 5
---

# Calendrier

Le module calendrier stocke des événements avec date, heure, lieu, description et image. Le backend affiche les événements en vue mensuelle. Ouvrez **Modules** dans le menu principal et choisissez **calendar/events**.

![Vue d'ensemble du calendrier avec navigation par mois, numéros de semaine, lignes de jours et boutons d'ajout par jour](/img/manual/fr/calendar/01-calendar.webp)

## Vue d'ensemble du backend {/* #backend-overview */}
Le titre de la page est **calendar** et le panneau principal est **calendar overview**. Il affiche le mois courant avec une ligne par jour et les numéros de semaine dans la colonne de gauche.

- Cliquez sur la flèche gauche ou droite pour changer de mois.
- Cliquez sur **today** pour revenir au mois courant.
- Cliquez sur le bouton calendrier-plus d'une ligne de jour pour créer un événement ce jour-là.
- Cliquez sur le bouton crayon d'un événement pour le modifier, et sur le bouton de suppression pour le retirer.

## Créer un événement {/* #create-an-event */}
1. Ouvrez **Modules** > **calendar/events**.
2. Cliquez sur le bouton calendrier-plus de la ligne du jour.
3. Remplissez **what** et la date dans **when**.
4. Définissez **to** pour la date et l'heure de fin.
5. Activez **all day** lorsque l'événement n'a pas d'heure.
6. Choisissez la règle de répétition dans **repeats**, et définissez **time period** et **till** lorsqu'il se répète.
7. Remplissez **where**, **calendar** et le lien facultatif.
8. Ajoutez le **teaser text**, la **description** et une **image**.
9. Activez **Activated** et cliquez sur **Save & close**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| what | Titre d'événement obligatoire. |
| when | Date et heure de début. |
| to | Date et heure de fin. Par défaut, une heure après le début. |
| all day | Masque les champs d'heure et marque l'événement comme toute la journée. |
| repeats | Règle de répétition. Choisissez **Does not repeat**, **Daily**, **Weekly**, **Monthly**, **Yearly** ou une règle de jour de semaine. |
| time period / till | Date de début et de fin de la plage de répétition. Affichées lorsqu'une règle de répétition est sélectionnée. |
| where | Lieu de l'événement. Utilisé aussi comme valeur du filtre de lieu du frontend. |
| calendar | Tags séparés par des virgules pour filtrer les événements. |
| AID/alias/url | Cible frontend du lien de l'événement. Génère le lien suivant dans le frontend. |
| teaser text | Texte court pour les vues de liste. |
| description | Texte complet de l'événement dans l'éditeur WYSIWYG. |
| Image | Image de l'événement avec les options **Enlarge**, **Lightbox**, **Caption** et de lien. |
| Status | **Activated** affiche l'événement sur le frontend. |
| Save entry as duplicate | Stocke à nouveau l'événement sous forme de nouvelle copie. |

:::note
Le module n'a pas de partie de contenu. Affichez les événements sur une page avec la balise de remplacement `{CALENDAR}` dans un article ou un modèle.
:::

:::note
Les entrées de tag sont gérées sur le formulaire d'événement. Il n'y a pas de page de gestion des tags séparée.
:::

:::note
Les règles de répétition incluent quotidien, jours de semaine uniquement, lundi à vendredi, jours de semaine uniques, hebdomadaire, mensuel, annuel, mercredi à dimanche et fins de semaine.
:::

:::note
Les dates de répétition ne s'appliquent qu'à l'intérieur de **time period** et **till**.
:::

:::note
**AID/alias/url** accepte un ID de page, un alias d'article ou une URL complète.
:::

:::note
Les événements ont besoin d'un statut actif et d'une date dans la plage sélectionnée pour apparaître dans les requêtes du frontend.
:::

:::note
Les visiteurs peuvent changer la plage de dates et le filtre de lieu sur le frontend lorsque le modèle propose ces contrôles.
:::

## Voir aussi {/* #see-also */}
- Ajouter la balise de remplacement à une page : [Modifier et publier un article](../articles/02-edit-and-publish.md).
- Consulter les balises de remplacement : [Balises de remplacement](../../integrator/replacement-tags/01-overview.md).
- Parcourir les types de parties de contenu : [Parties de contenu](../content-parts/index.md).
