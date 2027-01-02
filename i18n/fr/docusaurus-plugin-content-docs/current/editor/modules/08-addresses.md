---
title: Adresses
description: Gérer les enregistrements d'adresses et de contacts dans le backend et les afficher dans un annuaire d'adresses du frontend.
sidebar_position: 8
---

# Adresses

Le module Addresses gère les enregistrements d'entreprises et de contacts dans le backend. Les enregistrements publics et actifs apparaissent dans un annuaire d'adresses filtrable sur le frontend. Ouvrez **Modules** dans le menu principal et choisissez **phpwcms Adresses**.

![Gestion des adresses phpwcms avec le bouton Add entry, le filtre de pays et la liste d'adresses](/img/manual/fr/addresses/01-addresses.webp)

## Ajouter une adresse {/* #add-an-address */}
1. Ouvrez **Modules** > **phpwcms Adresses**.
2. Cliquez sur **Ajouter une adresse**.
3. Remplissez **Société** ou **Nom**. L'entreprise ou le nom de famille est obligatoire.
4. Saisissez l'adresse postale et les coordonnées de contact.
5. Sélectionnez **Pays** et, si nécessaire, les pays dans **Aussi pour**.
6. Activez **Public** pour afficher l'entrée dans l'annuaire du frontend.
7. Laissez **Actif** activé et enregistrez l'entrée.

## Vue de liste {/* #list-view */}
Le titre de la page est **phpwcms Gestion des adresses**. La liste affiche **Company/Name**, **Localité**, **C**, **S** et **Actions**.

- Saisissez dans le champ de recherche pour filtrer par prénom, nom, entreprise, ville, code postal, rue, complément ou e-mail.
- Sélectionnez un pays dans le filtre **Pays** pour limiter la liste.
- Utilisez les boutons de statut pour passer entre les entrées actives et inactives.
- Choisissez le nombre de lignes par page dans le sélecteur de liste.
- Utilisez les actions pour modifier, vérifier ou supprimer une entrée.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Representation office | Marque l'entrée comme bureau de représentation. |
| Company | Nom de l'entreprise. L'entreprise ou le **Nom** est obligatoire. |
| Location | Nom du lieu pour l'entrée. |
| Title / Forename / Name | Champs de la personne. |
| Street / Addition / City / Zip code / Region | Adresse postale. |
| Country | Pays principal de l'entrée. |
| Also for | Pays supplémentaires où l'entrée apparaît dans l'annuaire. |
| Phone / Fax / Mobile / Website / Email | Champs de contact. Le format de l'e-mail est validé. |
| Language | Langue de l'entrée. |
| Files | Fichiers joints avec descriptions. |
| Annotation | Note en texte libre. |
| Zip code area | Valeur de regroupement pour l'annuaire. |
| Geo latitude / Geo longitude | Coordonnées pour la sortie de carte. |
| Get coordinates | Remplit la latitude et la longitude à partir de l'adresse postale. |
| Show map | Ouvre un lien Google Maps vers les coordonnées. |
| Sort | Ordre de tri dans l'annuaire du frontend. |
| Public | Seules les entrées publiques apparaissent dans l'annuaire du frontend. |
| Active | État de l'enregistrement. |

## Annuaire du frontend {/* #frontend-locator */}
1. Créez ou modifiez l'article qui doit afficher la liste d'adresses.
2. Ajoutez l'espace réservé `{PHPWCMS-ADDRESS-LOCATOR}` au texte de l'article ou au modèle.
3. Enregistrez et publiez l'article.

L'annuaire n'affiche que les enregistrements avec **Public** et **Actif** activés. Les visiteurs peuvent filtrer par continent, pays, ville, code postal et texte libre. Chaque carte affiche les données de contact, et les personnes de contact et fichiers joints facultatifs se déploient dans la carte.

:::note
La mise en page de l'annuaire est fixe et suit les styles Bootstrap du site. Elle n'a pas de sélection de modèle.
:::

:::note
Les entrées sont triées par **Ordre de tri**, code postal et entreprise.
:::

:::tip
**Obtenir les coordonnées** nécessite la rue, le code postal et la ville.
:::

:::note
Supprimer une entrée la masque. Cela ne retire pas l'enregistrement de la base de données.
:::

:::note
Il n'y a pas d'import ou d'export CSV pour les enregistrements d'adresses.
:::

:::note
Les abonnés à la newsletter sont distincts de ce module. Ils se trouvent sous **Messages**, voir [Abonnés à la newsletter](../messaging/02-subscribers.md).
:::

## Voir aussi {/* #see-also */}
- Ajouter l'espace réservé à une page : [Modifier et publier un article](../articles/02-edit-and-publish.md).
- Consulter les balises de remplacement : [Balises de remplacement](../../integrator/replacement-tags/01-overview.md).
- Parcourir les types de parties de contenu : [Parties de contenu](../content-parts/index.md).
