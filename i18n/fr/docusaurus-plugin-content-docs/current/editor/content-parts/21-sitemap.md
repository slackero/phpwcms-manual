---
title: Sitemap
description: Afficher les niveaux de structure sous un niveau de départ comme une liste imbriquée avec des liens d'articles facultatifs.
sidebar_position: 21
---

# Sitemap

Utilisez la partie de contenu **Sitemap** pour parcourir les niveaux de structure sous un niveau de départ et les afficher comme une liste imbriquée. Vous pouvez ajouter les articles marqués pour le sitemap de chaque niveau.

![Formulaire de la partie de contenu Sitemap](/img/manual/fr/sitemap/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Article center**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Add new content part**.
4. Remplissez le formulaire et cliquez sur **Save & close**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Before | HTML facultatif affiché avant le sitemap. |
| After | HTML facultatif affiché après le sitemap. |
| Level icon | URL d'image utilisée comme icône de puce de chaque entrée de niveau de structure. |
| Article icon | URL d'image utilisée comme icône de puce de chaque entrée d'article. |
| Start at | Niveau de structure où la liste commence. **Index (website start)** commence au niveau supérieur. |
| Display | Choisissez **Structure levels only** ou **Structure levels + articles**. |
| Without start level | N'affiche pas le niveau de départ comme première entrée ; n'affiche que ses niveaux enfants. |
| Level class | Classe CSS pour la liste des niveaux. |
| Article class | Classe CSS pour la liste des articles. |
| Counter | Choisissez **Add to class name** pour ajouter le numéro de profondeur d'imbrication aux deux noms de classe. |

## Configurer le sitemap {/* #configure-the-sitemap */}
1. Choisissez le niveau **Start at**. **Index (website start)** commence au niveau supérieur de la structure.
2. Choisissez **Display** : **Structure levels only** ou **Structure levels + articles**.
3. Facultatif : activez **Without start level** pour omettre le niveau de départ et n'afficher que ses niveaux enfants.
4. Facultatif : saisissez les HTML **Before** et **After** affichés autour du sitemap.
5. Facultatif : saisissez les URL d'image **Level icon** et **Article icon** utilisées comme icônes de puce.
6. Facultatif : saisissez une **Level class** et une **Article class**, et choisissez **Add to class name** sous **Counter**.
7. Cliquez sur **Save & close**.

## Remarques {/* #notes */}
:::note
Un niveau avec une redirection pointe directement vers sa cible de redirection.
:::

:::note
Un niveau liste ses articles uniquement lorsque plus d'un article est marqué pour le sitemap.
:::

:::note
Les articles suivent l'ordre des articles du niveau de structure. Les articles ayant une priorité sont listés en premier.
:::

:::warning
Seuls les niveaux visibles par les visiteurs apparaissent. Les niveaux masqués, les niveaux que seuls les utilisateurs enregistrés peuvent ouvrir et les niveaux marqués **No sitemap** sont ignorés.
:::

:::warning
Les articles n'apparaissent que lorsque l'article est actif, visible et que l'interrupteur de statut **Sitemap** est activé.
:::

## Voir aussi {/* #see-also */}
- [Menu d'articles](18-article-menu.md)
- [Arborescence de structure](../structure/01-structure-tree.md)
- [Déplacer et trier](../articles/03-move-and-sort.md)
