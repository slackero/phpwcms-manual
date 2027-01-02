---
title: Article teaser/lien
description: Lister des articles sélectionnés ou collectés automatiquement comme teasers avec résumé, image et options de tri.
sidebar_position: 17
---

# Article teaser/lien

Utilisez la partie de contenu **Lien articles** pour lister des articles comme teasers. Vous pouvez choisir les articles un par un ou les collecter automatiquement par niveau de structure, règle de tri et tags de mots-clés ; chaque teaser affiche le titre, le résumé et l'image de l'article dans un format contrôlé par le modèle sélectionné.

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

![Formulaire de la partie de contenu Teaser/link article avec les listes de sélection et les options de tri](/img/manual/fr/teaser-link-article/01-editor.webp)

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Sélectionnez le modèle pour la liste de teasers. L'option **Par défaut** utilise le modèle du jeu de modèles actif. |
| Show teaser/link article only once per page | Ignore les articles qu'une autre partie de contenu teaser de la même page a déjà affichés. |
| Column | Définissez le nombre de teasers par ligne. |
| Link single article inside structure level with structure level | Lorsqu'un article est le seul article de son niveau de structure, liez vers le niveau de structure au lieu de l'article. L'option se trouve à côté du libellé de ligne **[More…] link**. |
| Summary | Saisissez la limite de mots affichée en ligne sous la forme **Mots max. pour le sommaire**. Tronquez le résumé après ce nombre de mots. Une valeur négative compte des caractères au lieu de mots. |
| Hide summary text | N'affichez pas le résumé pour aucun teaser. |
| Allowed tags | Définissez les balises HTML qui restent dans le résumé. Laissez vide pour supprimer toutes les balises. |
| Max width | Définissez la largeur de l'image de liste en pixels. |
| Max height | Définissez la hauteur de l'image de liste en pixels. |
| Crop thumbnail | Recadrez l'image de liste à la taille donnée au lieu de la mettre à l'échelle proportionnellement. |
| Selector | Choisissez l'ordre des articles. **Manuel (flèche haut/bas)** utilise l'ordre de la liste de sélection. Les autres valeurs trient par date, titre, mots-clés, ordre de tri d'article ou aléatoirement. |
| Use prio | Triez les articles de priorité plus élevée en premier. |
| Selection | Déplacez les articles entre la liste disponible et la liste sélectionnée. Utilisez les boutons fléchés pour changer l'ordre des articles sélectionnés. |
| Filter | Restreignez la liste disponible à un niveau de structure et, éventuellement, aux articles ayant les tags correspondants. |
| Max articles | Définissez le nombre d'articles retournés par la collecte automatique. |
| Site level | Sélectionnez les niveaux de structure que la collecte automatique lit. |
| Tags | Sélectionnez les tags de mots-clés pour la collecte automatique. |
| And/or | Choisissez comment les tags se combinent : **Ou** conserve les articles ayant au moins un tag, **Et** conserve les articles ayant tous les tags, **Pas** exclut les articles ayant tous les tags, **Aucun** conserve les articles sans aucun tag. |

## Remarques {/* #notes */}
:::note
**Sélection** et **Filtrer** apparaissent lorsque **Sélecteur** est défini sur **Manuel (flèche haut/bas)**. **Max articles** et **Niveau du site** apparaissent en mode automatique.
:::

:::note
Choisissez **Manuel (flèche haut/bas)** dans **Sélecteur** pour utiliser les articles de la liste **Sélection** dans l'ordre indiqué. Toute autre valeur collecte les articles automatiquement et ignore la liste manuelle.
:::

:::note
L'image de liste provient des options d'image de résumé de l'article. Définissez une image dans les paramètres de l'article pour en afficher une.
:::

:::note
La limite de mots **Résumé** et **Largeur max.** / **Hauteur max.** remplacent les paramètres de l'article pour les teasers de cette partie de contenu.
:::

:::warning
La collecte automatique n'affiche que les articles publiés qui ne sont pas définis comme sans teaser. Les dates de début et de fin planifiées s'appliquent en dehors du mode aperçu.
:::

:::warning
Un teaser n'affiche le lien vers l'article que lorsque l'article a l'option more-link activée.
:::

:::warning
Lorsqu'aucun article ne correspond à la sélection ou au filtre, la partie de contenu n'affiche rien.
:::

## Voir aussi {/* #see-also */}
- [Menu d'articles](18-article-menu.md)
- [Actualités](19-news.md)
- [Modifier et publier un article](../articles/02-edit-and-publish.md)
