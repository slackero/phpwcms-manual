---
title: Actualités
description: Lister des enregistrements de news comme teasers et ouvrir un seul enregistrement comme page de détail.
sidebar_position: 19
---

# Actualités

Utilisez la partie de contenu **News** pour lister des enregistrements de news dans le frontend. Elle sert à la fois de vue de liste et de vue de détail : les visiteurs voient la liste par défaut et ouvrent un enregistrement lorsqu'ils suivent son lien de détail.

Les enregistrements eux-mêmes sont créés et modifiés dans la page du backend **Articles → News**. Voir [Gérer les entrées de news](../news/01-manage-news.md) pour les champs d'entrée, les tags, les dates et les interrupteurs de statut.

![Formulaire de la partie de contenu News](/img/manual/fr/news/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Article center**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Add new content part**.
4. Remplissez le formulaire et cliquez sur **Save & close**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Mise en page pour la vue de liste et la vue de détail. **Default** utilise le modèle du jeu de modèles actif. |
| Sorting | Champ et direction de l'ordre des entrées, par exemple **Sort date**, **Creation date**, **Change date**, **Start date**, **End date**, **Content title**, **Author**, **Title** ou **Place**, croissant ou décroissant. |
| Apply priorization | Liste les enregistrements de priorité plus élevée en premier, avant le tri choisi. |
| Tags | Limite la liste aux enregistrements portant ces tags de news. |
| Or / AND / Not | Choisissez comment plusieurs tags se combinent : enregistrements ayant l'un des tags, tous les tags ou aucun des tags. |
| Language | Limite la liste aux enregistrements dans les langues sélectionnées. Affiché uniquement lorsque l'installation utilise plus d'une langue. |
| Archived items | Choisissez **Include**, **Exclude** ou **Solely** pour les enregistrements archivés, ou listez tous les enregistrements dont la date de début est passée. |
| Items | Nombre maximal d'entrées dans la liste. Laissez le champ vide pour afficher toutes les entrées. |
| Skip top items | Nombre d'entrées initiales à ignorer. |
| Pagination | Ajoute des liens de page sous la liste. |
| Pagination basis | Choisissez comment les pages se répartissent : par **Count**, **Day**, **Week**, **Month** ou **Year**. |
| Items (next to Pagination basis) | Nombre d'entrées par page. Utilisé lorsque la base de pagination est **Count**. |
| Archive | Article cible pour le lien d'archive. Le formulaire stocke cette valeur, mais le moteur de rendu des news ne l'évalue pas, ce paramètre n'a donc aucun effet. |
| News article | Article cible qui ouvre la vue de détail. Laissez le champ vide pour ouvrir les détails dans l'article qui contient cette partie de contenu. |

## Configurer la liste {/* #configure-the-list */}
1. Choisissez le **Template** pour la vue de liste et la vue de détail. Laissez **Default** pour utiliser le modèle du jeu de modèles actif.
2. Choisissez le champ et la direction **Sorting**. Activez **Apply priorization** pour lister les enregistrements de priorité plus élevée en premier.
3. Facultatif : saisissez des **Tags** et choisissez **Or**, **AND** ou **Not** pour filtrer les enregistrements par tag.
4. Facultatif : choisissez la **Language** lorsque des enregistrements existent en plusieurs langues.
5. Choisissez le comportement **Archived items** : **Include**, **Exclude**, **Solely**, ou listez tous les enregistrements dont la date de début est passée.
6. Facultatif : limitez la liste avec **Items** et **Skip top items**.
7. Facultatif : activez **Pagination** et choisissez la **Pagination basis** et le nombre d'**Items** par page.
8. Facultatif : saisissez l'article cible **News article** avec le navigateur d'articles. La cible **Archive** est stockée mais n'est pas évaluée par le moteur de rendu des news, elle n'a donc aucun effet sur les liens.
9. Cliquez sur **Save & close**.

## Remarques {/* #notes */}
:::note
Dans la vue de détail, le titre de l'enregistrement remplace le titre de la page et le texte du teaser est utilisé comme description de la page pour les moteurs de recherche.
:::

:::note
Utilisez **News article** avec un alias d'article ou un ID d'article. Vous pouvez choisir l'article avec le navigateur d'articles à côté du champ. La cible **Archive** n'a aucun effet.
:::

:::warning
Un enregistrement n'apparaît que lorsque sa date de début est passée et que le paramètre d'archivage le permet.
:::

:::warning
Les liens de détail ne fonctionnent que pour les enregistrements qui autorisent l'option read-more.
:::

## Voir aussi {/* #see-also */}
- [Gérer les entrées de news](../news/01-manage-news.md)
- [Article teaser/lien](17-teaser-link-article.md)
- [Menu d'articles](18-article-menu.md)
- [Flux RSS](22-rss-feed.md)
