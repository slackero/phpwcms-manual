---
title: Recherche
description: Afficher un formulaire de recherche et une liste de résultats classés pour les articles, les enregistrements de news et les modules.
sidebar_position: 20
---

# Recherche

Utilisez la partie de contenu **Search** pour afficher un formulaire de recherche et la liste des résultats correspondants. La même partie de contenu sert aux deux états : elle affiche d'abord le formulaire, puis les résultats lorsqu'un visiteur soumet une recherche.

![Formulaire de la partie de contenu Search](/img/manual/fr/search/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Article center**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Add new content part**.
4. Remplissez le formulaire et cliquez sur **Save & close**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Mise en page pour le formulaire et la liste de résultats. **Default** utilise le modèle du jeu de modèles actif. |
| Per page (if empty show max. 25) | Nombre de résultats sur une page. Laissez le champ vide pour 25 résultats. |
| Open new window | Ouvre les liens de résultat dans une nouvelle fenêtre du navigateur. |
| Max. words for summary | Longueur du résumé affiché pour chaque résultat. |
| Highlight | Met en évidence les mots recherchés dans le résumé du résultat et dans la page cible. |
| Minimum number of chars of search input | Les mots plus courts que cette longueur ne sont pas utilisés pour la mise en évidence. La valeur par défaut est 3. |
| Hide search teaser text | N'affiche pas la ligne de résumé sous chaque résultat. |
| Search start | Limite la recherche aux niveaux de structure sélectionnés. |
| Search type | Choisissez **Or** pour correspondre à n'importe quel mot recherché, ou **AND** pour exiger tous les mots recherchés. |
| No search for | Exclut les correspondances dans les données **Filename**, **Author**, **Caption** ou **Keywords**. |
| Search also | Inclut les résultats des modules activés dans la recherche. |
| News | Recherche aussi dans les enregistrements de news. |
| Language | Limite la recherche de news aux langues sélectionnées. |
| Tags | Limite la recherche de news aux enregistrements portant ces tags de news. |
| Not | Choisissez comment plusieurs tags de news se combinent : **Or**, **AND** ou **Not**. |
| Target | Article qui ouvre la vue de détail des news. Saisissez un alias ou utilisez le navigateur d'articles. |
| Input | Texte de libellé du champ de recherche. |
| CSS class | Classe CSS du champ de recherche. |
| Button text | Texte du bouton de soumission. Par défaut, le mot pour Search. |
| CSS class | Classe CSS du bouton de soumission. |
| Result | Texte de libellé de la liste de résultats. |
| CSS class | Classe CSS de la liste de résultats. |
| Search navi | Cochez **Show always**, **Top**, **Bottom**, **Previous (also if no link)** ou **Next (also if no link)** pour contrôler les liens de page. |
| Search navi text | Ligne personnalisée pour les liens de page. Laissez le champ vide pour utiliser la ligne intégrée. |
| Align | Alignement du formulaire de recherche : **Left (default)**, **Right** ou **Center**. |
| Text / HTML | Affiche les textes d'introduction, de résultat et de sans résultat en HTML ou en texte brut. |
| Intro | Texte affiché tant que le formulaire est ouvert et qu'aucune recherche n'a été lancée. |
| Result | Texte affiché au-dessus de la liste de résultats après une recherche réussie. |
| No result | Texte affiché lorsqu'aucune entrée ne correspond à la recherche. |

## Configurer la recherche {/* #configure-the-search */}
1. Choisissez le **Template** pour le formulaire et la liste de résultats. Laissez **Default** pour utiliser le modèle du jeu de modèles actif.
2. Facultatif : modifiez **Per page (if empty show max. 25)** et **Max. words for summary**.
3. Facultatif : activez **Open new window** et **Highlight**, et définissez le **Minimum number of chars of search input**.
4. Facultatif : limitez la recherche avec **Search start**, choisissez **Search type** et excluez des données sous **No search for**.
5. Facultatif : activez **News** et définissez les champs **Language**, **Tags**, **Not** et **Target** pour les enregistrements de news.
6. Facultatif : dans **Search also**, choisissez les modules dont les résultats doivent apparaître dans la liste.
7. Saisissez les libellés **Input** et **Button text** et leurs classes CSS, ainsi que les textes **Intro**, **Result** et **No result**.
8. Configurez les interrupteurs **Search navi** et la ligne de page personnalisée facultative, puis cliquez sur **Save & close**.

## Remarques {/* #notes */}
:::note
Les résultats sont triés selon la fréquence d'apparition des mots recherchés. Avec **Search type** défini sur **AND**, seuls les résultats contenant chaque mot sont affichés.
:::

:::note
Les visiteurs peuvent utiliser `?` et `*` comme jokers dans un mot recherché.
:::

:::tip
La ligne de pagination prend en charge les espaces réservés `{PREV:Back}`, `{NEXT:Next}`, `#` pour la page courante, `##` pour le nombre total de pages, `{NAVI:123}` pour les liens de page numérotés et `{NAVI:1-3}` pour les plages de résultats, par exemple `{PREV:Back} page #/##`.
:::

:::warning
Les articles marqués **No search** et les niveaux de structure marqués **No search** ne sont jamais trouvés.
:::

## Voir aussi {/* #see-also */}
- [Sitemap](21-sitemap.md)
- [Actualités](19-news.md)
- [Article teaser/lien](17-teaser-link-article.md)
