---
title: Alias de partie de contenu
description: Afficher une autre partie de contenu sur cette page sans en dupliquer le contenu.
sidebar_position: 29
---

# Alias de partie de contenu

Utilisez la partie de contenu **Alias de la partie de contenu** pour afficher une partie de contenu existante sur un autre article. Elle utilise le même contenu, les modifications de la partie de contenu d'origine apparaissent donc partout où l'alias est utilisé.

![Paramètres de Contentpart alias dans l'éditeur d'article](/img/manual/fr/contentpart-alias/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Alias ID | Numéro de la partie de contenu à afficher. Saisissez le numéro ou utilisez le bouton de sitemap pour sélectionner la partie de contenu. |
| Display (block) setting of contentpart alias | Coché : la partie de contenu d'origine conserve sa propre zone d'affichage. Décoché : la zone d'affichage de cette partie de contenu alias s'applique. |
| Spaces of contentpart alias | Coché : la partie de contenu d'origine conserve ses propres espacements. Décoché : les espacements de cette partie de contenu alias s'appliquent. |
| Titles of contentpart alias | Coché : la partie de contenu d'origine conserve son propre titre et son propre sous-titre. Décoché : le titre et le sous-titre de cette partie de contenu alias s'appliquent. |
| Top link setting of contentpart alias | Coché : la partie de contenu d'origine conserve son propre paramètre de lien supérieur. Décoché : le paramètre de lien supérieur de cette partie de contenu alias s'applique. |
| Visibility of contentpart alias | Coché : la partie de contenu d'origine doit être visible. Si elle est masquée, cette partie de contenu alias n'affiche rien. |

### Cases de reprise {/* #take-over-checkboxes */}
Chaque case de reprise suit la même règle :

- Coché : la partie de contenu d'origine conserve sa propre valeur.
- Décoché : la valeur de cette partie de contenu alias s'applique.

Pour **Visibilité de l’alias de contenu**, la case cochée ajoute une condition : la partie de contenu d'origine doit être visible, sinon l'alias n'affiche rien.

## Remarques {/* #notes */}
:::note
La partie de contenu alias ne crée aucun contenu propre. Modifiez la partie de contenu d'origine pour changer son texte ou ses paramètres.
:::

:::note
Lorsque l'alias a une cible valide, un bouton de modification à côté de **ID alias** ouvre la partie de contenu d'origine.
:::

:::note
Le type de la partie de contenu d'origine est affiché à côté du bouton de modification.
:::

:::note
L'alias utilise la mise en page et les paramètres de la partie de contenu d'origine, sauf pour les valeurs de reprise décochées.
:::

:::note
L'Alias ID sélectionne une partie de contenu, pas un article entier. Utilisez Article teaser/lien pour afficher un article.
:::

:::note
Supprimer ou modifier un alias ne change pas la partie de contenu d'origine.
:::

:::warning
Une cible manquante, supprimée ou dans la corbeille n'affiche rien. Un ID enregistré qui n'existe plus est effacé lorsque vous enregistrez l'alias.
:::

:::warning
Ne pointez pas un alias vers un autre alias. Une chaîne d'alias n'affiche aucun contenu.
:::

:::warning
Si la partie de contenu d'origine est une partie de module et que le module n'est pas installé, le formulaire affiche un avertissement.
:::

## Voir aussi {/* #see-also */}
- [Article teaser/lien](17-teaser-link-article.md)
- [Modifier et publier un article](../articles/02-edit-and-publish.md)
- [Parties de contenu](index.md)
