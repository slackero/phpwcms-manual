---
title: Menu d'articles
description: Lister les articles d'un niveau de structure comme un menu simple avec résumés facultatifs.
sidebar_position: 18
---

# Menu d'articles

Utilisez la partie de contenu **Menu d’articles** pour lister les articles d'un niveau de structure comme un menu simple. Vous pouvez afficher un texte de résumé facultatif sous chaque entrée et marquer l'article actuellement ouvert.

![Formulaire de la partie de contenu Article menu](/img/manual/fr/article-menu/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Site level | Choisissez **Niveau du site actuel** pour lister les articles du niveau où se trouve cette partie de contenu, ou choisissez un autre niveau dans la liste de structure. |
| Display | Choisissez le format de sortie de la liste : `ul`, `div`, `dl`, `span` ou **Tableau**. |
| CSS class | Nom d'une classe CSS pour le conteneur de la liste. L'entrée active reçoit le nom de classe suivi de `-active`. |
| Numbered instead of article titles | Affiche le numéro de position de chaque entrée au lieu de son titre. |
| Label | Texte facultatif affiché une fois dans la liste avant les entrées. |
| Break | Texte facultatif inséré entre deux entrées. |
| Summary | Affiche le résumé de l'article sous chaque entrée du menu. |
| Max. Chars | Limite le résumé à ce nombre de caractères. |
| [More…] link | Texte de lien ajouté à un résumé raccourci et pointant vers l'article. |
| Wrap article title | Enveloppe chaque lien dans une balise HTML telle que `p`, `div`, `span`, un titre, `pre`, `blockquote` ou `em`. |
| Hide active article in article menu | Exclut de la liste l'article affiché actuellement. |

## Configurer le menu {/* #configure-the-menu */}
1. Choisissez le **Niveau du site**. **Niveau du site actuel** liste les articles du niveau qui contient cette partie de contenu.
2. Choisissez le format **Montrer**. Prenez `ul` ou `div` pour un menu simple, `dl` pour des listes de définitions, `span` pour un menu en ligne, ou **Tableau** pour une mise en page en tableau.
3. Facultatif : saisissez une **Classe CSS** pour styler la liste et l'entrée active.
4. Facultatif : activez **Résumé**, puis définissez **Caractères max.** et le texte **[More…] link** pour raccourcir les résumés longs.
5. Facultatif : saisissez un texte **Étiquette** et **Séparateur** pour séparer les entrées.
6. Facultatif : activez **Masquer le lien de l’article actif** pour garder l'article ouvert hors de la liste.
7. Cliquez sur **Enregistrer & fermer**.

## Remarques {/* #notes */}
:::note
Les entrées suivent l'ordre des articles que vous avez défini pour le niveau de structure. Les articles marqués d'une priorité sont listés en premier.
:::

:::note
Le lien de l'article ouvert reçoit le nom de classe `-active`, par exemple `menu-active` lorsque votre classe CSS est `menu`. Sans classe CSS, le suffixe est `alink-active`.
:::

:::warning
Seuls les articles actifs et visibles apparaissent. Les entrées masquées et les entrées hors de leur plage de dates sont ignorées.
:::

## Voir aussi {/* #see-also */}
- [Article teaser/lien](17-teaser-link-article.md)
- [Actualités](19-news.md)
- [Sitemap](21-sitemap.md)
