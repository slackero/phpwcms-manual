---
title: Glossaire
description: Gérer les termes du glossaire et les afficher comme mots-clés mis en évidence et une partie de contenu glossaire sur le frontend.
sidebar_position: 13
---

# Glossaire

Le module Glossary stocke des définitions de termes et transforme les balises de glossaire explicites dans le contenu du frontend en infobulles. Il fournit aussi une partie de contenu **Plug-in** qui liste les termes du glossaire avec un filtre alphabétique. Ouvrez **Modules** dans le menu principal et choisissez **Glossaire**.

![Backend Glossary avec le bouton Create glossary entry, la recherche et les colonnes Title, Keyword, Tag et Actions](/img/manual/fr/glossary/01-glossary.webp)

## Créer une entrée de glossaire {/* #create-a-glossary-entry */}
1. Ouvrez **Modules** > **Glossaire**.
2. Cliquez sur **Créer une entrée de glossaire**.
3. Saisissez le terme dans **Titre du glossaire**.
4. Saisissez les mots-clés séparés par des virgules dans **Mot-clé du glossaire**.
5. Remplissez **Tag de glossaire** lorsque vous filtrez les entrées par tag.
6. Rédigez la définition dans **Description du glossaire**.
7. Activez **Marquer le mot-clé du glossaire sur le site** pour rendre l'entrée disponible pour les balises de glossaire sur les pages.
8. Activez **Activé** et enregistrez l'entrée.

## Vue de liste {/* #list-view */}
La liste affiche **Titre**, **Mot-clé**, **Balise / Tag** et **Actions**.

- Saisissez dans le champ de recherche et cliquez sur le bouton de recherche pour filtrer les entrées.
- Utilisez les boutons de statut pour passer entre les entrées actives et inactives.
- Choisissez le nombre de lignes par page dans le sélecteur de liste.
- Utilisez les actions pour modifier ou supprimer une entrée.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Glossary title | Nom du terme affiché dans les listes et les infobulles. |
| Glossary keyword | Mots-clés séparés par des virgules qui déclenchent l'infobulle. |
| Glossary tag | Tag pour le filtrage dans la partie de contenu glossaire. |
| Glossary description | Texte de définition affiché dans l'infobulle et les listes. |
| Tag glossary keyword in frontend | Requis pour les balises de glossaire : seules les entrées avec cet indicateur activé se résolvent en infobulles. |
| Activated | État de l'entrée. Les entrées inactives n'apparaissent pas sur le frontend. |

## Utiliser la partie de contenu Glossaire {/* #use-the-glossary-content-part */}
1. Ouvrez **Articles** et modifiez l'article qui doit afficher le glossaire.
2. Ajoutez la partie de contenu **Plug-in** et sélectionnez le module **Glossaire**.
3. Remplissez les champs.
4. Cliquez sur **Enregistrer & fermer**.

| Paramètre | Rôle |
| --- | --- |
| Template | Fichier de modèle pour la liste de mots-clés. Laissez vide pour le modèle par défaut. |
| Glossary filter | Groupes de navigation alphabétique, par exemple `A B C D E ... Z` ou `A-D E-H ... W-Z`. |
| List view | **Nombre max. de mots de la description** limite la longueur de la définition dans la liste. |
| Glossary tag | Affiche uniquement les entrées avec ce tag. |
| No entry found text | Message affiché lorsque le filtre ne retourne aucune entrée. |

## Infobulles du frontend {/* #frontend-tooltips */}
Marquez un terme dans le contenu avec la balise de glossaire :

```text
[glossary CMS]content management system[/glossary]
```

Le module transforme ce balisage en infobulle. Le mot-clé entre `[glossary ` et `]` doit correspondre à un mot-clé d'une entrée active qui a **Marquer le mot-clé du glossaire sur le site** activé. L'entrée correspondante fournit le titre et la description de l'infobulle. Le texte visible entre les balises est enveloppé dans un élément de classe CSS `glossary`. Le module ne parcourt pas automatiquement le texte de la page à la recherche de mots-clés ; seules les balises de glossaire explicites créent des infobulles.

:::note
Une infobulle nécessite une entrée active avec **Marquer le mot-clé du glossaire sur le site** activé.
:::

:::note
La correspondance des mots-clés est exacte pour chaque mot-clé séparé par des virgules. La balise de glossaire doit utiliser la forme exacte du mot-clé de l'entrée.
:::

:::note
La partie de contenu glossaire liste les entrées et prend en charge le filtre alphabétique. Elle n'ajoute pas de balises de glossaire au texte de la page.
:::

:::note
Le texte du glossaire participe aussi à la recherche du frontend.
:::

:::tip
Pour le formulaire de la partie de contenu, ajoutez la partie de contenu **Plug-in** et choisissez le module glossary. Voir [Modifier et publier un article](../articles/02-edit-and-publish.md).
:::

## Voir aussi {/* #see-also */}
- Ajouter la partie de contenu glossaire à une page : [Modifier et publier un article](../articles/02-edit-and-publish.md).
- Parcourir les types de parties de contenu : [Parties de contenu](../content-parts/index.md).
- Consulter les balises de remplacement : [Balises de remplacement](../../integrator/replacement-tags/01-overview.md).
