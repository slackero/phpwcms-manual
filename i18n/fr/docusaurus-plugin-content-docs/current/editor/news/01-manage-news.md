---
title: Gérer les entrées de news
description: Créez, modifiez, filtrez et triez les enregistrements de news dans la page News du backend et affichez-les avec la partie de contenu News.
sidebar_position: 1
---

# Gérer les entrées de news

Les entrées de news sont des enregistrements distincts des articles. Vous les créez et les modifiez dans la page du backend **Actualités**, et une partie de contenu **Actualités** sur un article les liste et les ouvre comme pages de détail. Les mêmes enregistrements alimentent la recherche, les filtres de tags des teasers et les flux RSS.

![La page News avec la liste des entrées, les filtres et le bouton Create news entry](/img/manual/fr/news-backend/01-news-list.webp)

## Avant de commencer {/* #before-you-start */}
- Votre compte dispose de la permission **Actualités**. Demandez à un administrateur lorsque l'entrée est absente du menu **Articles**. Voir [Utilisateurs et groupes d'utilisateurs](../../administrator/users-usergroups/01-users-and-usergroups.md).
- Vous savez quel article contient la liste. La partie de contenu **Actualités** construit la liste et la vue de détail. Voir [Partie de contenu News](../content-parts/19-news.md).

## Ouvrir la page News {/* #open-the-news-page */}
1. Ouvrez **Articles** dans le menu principal.
2. Choisissez **Actualités** dans le sous-menu.

La page liste chaque entrée de news avec son titre, sa date de début, sa date de fin, sa date de tri, sa priorité et les actions de ligne. La barre d'outils au-dessus de la liste la filtre :

| Contrôle | Effet |
| --- | --- |
| Boutons œil et œil barré | Basculent l'affichage des entrées actives, des entrées inactives ou des deux. Les deux sont allumés par défaut |
| Liste déroulante **Ordre de tri** | Trie par priorisation, titre, date de début, date de fin ou date de tri, croissant ou décroissant |
| Liste déroulante **Balise / Tag** | Limite la liste aux entrées portant un tag de news |
| Champ de recherche et bouton **Filtrer** | Limite la liste aux entrées dont le titre ou le texte contient le terme |
| Liste déroulante des éléments par page | Nombre d'entrées par page de liste |
| **Créer une actualité** | Ouvre le formulaire de news vide |

![Formulaire d'entrée de news avec titre, format de texte, dates, tags et interrupteurs de statut](/img/manual/fr/news-backend/02-news-form.webp)

## Créer ou modifier une entrée de news {/* #create-or-edit-a-news-entry */}
1. Cliquez sur **Créer une actualité**, ou sur le bouton de modification d'une ligne de liste.
2. Remplissez les champs du formulaire, voir le tableau ci-dessous.
3. Cliquez sur **Créer le bloc de contenu** (entrée existante : **Valider les modifications**) pour rester sur le formulaire, ou sur **Enregistrer & fermer** pour revenir à la liste.

| Champ | Rôle |
| --- | --- |
| Content title | Titre de l'entrée. Obligatoire ; l'enregistrement est refusé lorsqu'il est vide |
| Subtitle | Deuxième ligne facultative sous le titre |
| Text format | Format du texte teaser : **Texte brut**, **Markdown**, **Textile** ou **Line breaks** (`br`) |
| Teaser text | Résumé affiché dans la liste et utilisé comme description de la page dans la vue de détail |
| Start date and time | Date à partir de laquelle l'entrée apparaît ; les entrées dont la date de début est future restent masquées |
| End date and time | Date après laquelle l'entrée est comptée comme archivée |
| Sorting date and time | Date utilisée par le tri **Trier par date** de la partie de contenu News |
| Title | Titre d'URL utilisé pour l'alias et les liens |
| Alias | Nom d'URL de la vue de détail. Cliquez sur le libellé de l'alias pour le remplir à partir du titre |
| Author | Nom affiché comme auteur |
| Place | Ligne de lieu pour l'entrée ; disponible comme champ de tri dans la partie de contenu |
| Tags | Tags de news séparés par des virgules. Les tags existants sont suggérés ; confirmez chacun avec la touche tabulation |
| Language | Langue de l'entrée. Affiché lorsque l'installation utilise plus d'une langue |
| Prioritization | Valeur de priorité ; **Utiliser la priorité** dans la partie de contenu liste les valeurs plus élevées en premier |
| Template | Modèle de partie de contenu pour le balisage de liste et de détail. **Par défaut** utilise le jeu de modèles actif |
| More URL/ID | Cible du lien read-more, par exemple une URL externe ou un article |
| Template image, file and caption | Image et fichier de téléchargement facultatifs avec titre, description, copyright et texte alternatif pour l'entrée |
| [More…] link | Active le lien de détail. Les liens de détail ne fonctionnent que pour les entrées avec cet interrupteur activé |
| No search | Garde l'entrée hors de l'index de recherche et de la recherche du site |
| Allow Social Sharing | Ajoute des métadonnées OpenGraph pour l'entrée |
| Available after end date (archive) | Garde l'entrée disponible après sa date de fin au lieu de la masquer |
| Save entry as duplicate | Enregistre le formulaire comme nouvelle entrée au lieu d'écraser l'entrée actuelle |
| Publish | Active l'entrée dans le frontend et la liste |

Le formulaire propose aussi les boutons **Ouvrir le navigateur d’images** et **Ouvrir le navigateur de fichiers** pour choisir l'image et le fichier de modèle depuis le centre de fichiers, plus les champs **Description** et **Site internet** pour les métadonnées de l'entrée.

## Copier, basculer et supprimer {/* #copy-toggle-and-delete */}
Chaque ligne de liste propose quatre boutons : le bouton œil bascule l'entrée entre active et inactive, le crayon ouvre le formulaire de modification, le bouton de copie ouvre le formulaire prérempli avec les mêmes données pour que vous puissiez l'enregistrer comme nouvelle entrée, et le bouton corbeille supprime l'entrée après confirmation. L'interrupteur de publication est aussi disponible sur le formulaire de modification sous le nom **Publié** ; l'interrupteur **Enregistrer une copie** y crée une entrée en double.

:::note
Les tags de news sont stockés dans leur propre type de catégorie `news` et ne sont pas les tags de fichiers ni les mots-clés d'articles. Le formulaire News ne suggère que les noms de tags de news. Les champs de mots-clés d'articles et de tags de fichiers suggèrent depuis tout le pool des catégories, les noms de tags de news peuvent donc y apparaître aussi. Les mots-clés du glossaire sont un système distinct. Saisissez les tags sur lesquels vous voulez filtrer dans la partie de contenu News.
:::

:::warning
Une entrée de news n'apparaît dans le frontend que lorsque sa date de début est passée et que le paramètre d'archivage le permet. Le champ **Lien « En savoir plus »** contrôle où mène le lien de détail ; sans **Read more**, l'entrée n'a pas de lien de détail.
:::

## Comment la partie de contenu News affiche les entrées {/* #how-the-news-content-part-shows-entries */}
La partie de contenu **Actualités** sur un article liste les entrées et ouvre **Lien « En savoir plus »** ou la vue de détail intégrée. Le tri, les filtres de tags, le filtre de langue, l'archivage, les limites d'éléments, le nombre d'éléments ignorés et la pagination sont configurés par partie de contenu, pas globalement. Voir [Partie de contenu News](../content-parts/19-news.md).

Les parties de contenu apparentées lisent les mêmes enregistrements :

- **Rechercher** peut inclure les résultats de news et les filtrer par tags.
- **Lien articles** collecte les enregistrements de news portant les tags sélectionnés.
- **Fil RSS** peut publier les entrées de news comme éléments de flux.

## Voir aussi {/* #see-also */}
- [Partie de contenu News](../content-parts/19-news.md)
- [Partie de contenu Search](../content-parts/20-search.md)
- [Article teaser/lien](../content-parts/17-teaser-link-article.md)
- [Utilisateurs et groupes d'utilisateurs](../../administrator/users-usergroups/01-users-and-usergroups.md)
