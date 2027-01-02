---
title: Recherche
description: Afficher un formulaire de recherche et une liste de résultats classés pour les articles, les enregistrements de news et les modules.
sidebar_position: 20
---

# Recherche

Utilisez la partie de contenu **Rechercher** pour afficher un formulaire de recherche et la liste des résultats correspondants. La même partie de contenu sert aux deux états : elle affiche d'abord le formulaire, puis les résultats lorsqu'un visiteur soumet une recherche.

![Formulaire de la partie de contenu Search](/img/manual/fr/search/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Mise en page pour le formulaire et la liste de résultats. **Par défaut** utilise le modèle du jeu de modèles actif. |
| Per page (if empty show max. 25) | Nombre de résultats sur une page. Laissez le champ vide pour 25 résultats. |
| Open new window | Ouvre les liens de résultat dans une nouvelle fenêtre du navigateur. |
| Max. words for summary | Longueur du résumé affiché pour chaque résultat. |
| Highlight | Met en évidence les mots recherchés dans le résumé du résultat et dans la page cible. |
| Minimum number of chars of search input | Les mots plus courts que cette longueur ne sont pas utilisés pour la mise en évidence. La valeur par défaut est 3. |
| Hide search teaser text | N'affiche pas la ligne de résumé sous chaque résultat. |
| Search start | Limite la recherche aux niveaux de structure sélectionnés. |
| Search type | Choisissez **Ou** pour correspondre à n'importe quel mot recherché, ou **Et** pour exiger tous les mots recherchés. |
| No search for | Exclut les correspondances dans les données **Nom du fichier**, **Auteur**, **Texte de remlacement** ou **Mots clés**. |
| Search also | Inclut les résultats des modules activés dans la recherche. |
| News | Recherche aussi dans les enregistrements de news. |
| Language | Limite la recherche de news aux langues sélectionnées. |
| Tags | Limite la recherche de news aux enregistrements portant ces tags de news. |
| Not | Choisissez comment plusieurs tags de news se combinent : **Ou**, **Et** ou **Pas**. |
| Target | Article qui ouvre la vue de détail des news. Saisissez un alias ou utilisez le navigateur d'articles. |
| Input | Texte de libellé du champ de recherche. |
| CSS class | Classe CSS du champ de recherche. |
| Button text | Texte du bouton de soumission. Par défaut, le mot pour Search. |
| CSS class | Classe CSS du bouton de soumission. |
| Result | Texte de libellé de la liste de résultats. |
| CSS class | Classe CSS de la liste de résultats. |
| Search navi | Cochez **Toujours visible**, **Haut**, **Bas de page**, **Précédent (aussi si pas de lien)** ou **Prochain (aussi si pas de lien)** pour contrôler les liens de page. |
| Search navi text | Ligne personnalisée pour les liens de page. Laissez le champ vide pour utiliser la ligne intégrée. |
| Align | Alignement du formulaire de recherche : **À gauche (par défaut)**, **À droite** ou **Au centre**. |
| Text / HTML | Affiche les textes d'introduction, de résultat et de sans résultat en HTML ou en texte brut. |
| Intro | Texte affiché tant que le formulaire est ouvert et qu'aucune recherche n'a été lancée. |
| Result | Texte affiché au-dessus de la liste de résultats après une recherche réussie. |
| No result | Texte affiché lorsqu'aucune entrée ne correspond à la recherche. |

## Configurer la recherche {/* #configure-the-search */}
1. Choisissez le **Gabarit** pour le formulaire et la liste de résultats. Laissez **Par défaut** pour utiliser le modèle du jeu de modèles actif.
2. Facultatif : modifiez **Par page (vide = tous)** et **Mots max. pour le sommaire**.
3. Facultatif : activez **Ouvrir une nouvele fenètre** et **Surligner**, et définissez le **Caractères minimaux pour lancer la recherche**.
4. Facultatif : limitez la recherche avec **Début de la recherche**, choisissez **Type de recherche** et excluez des données sous **Ne pas rechercher**.
5. Facultatif : activez **Actualités** et définissez les champs **Langue**, **Mots-clés / Tags**, **Pas** et **Cible** pour les enregistrements de news.
6. Facultatif : dans **Module de recherche**, choisissez les modules dont les résultats doivent apparaître dans la liste.
7. Saisissez les libellés **Entrée** et **Texte du bouton** et leurs classes CSS, ainsi que les textes **Introduction**, **Résultat** et **Pas de résultat**.
8. Configurez les interrupteurs **Navigation de recherche** et la ligne de page personnalisée facultative, puis cliquez sur **Enregistrer & fermer**.

## Remarques {/* #notes */}
:::note
Les résultats sont triés selon la fréquence d'apparition des mots recherchés. Avec **Type de recherche** défini sur **Et**, seuls les résultats contenant chaque mot sont affichés.
:::

:::note
Les visiteurs peuvent utiliser `?` et `*` comme jokers dans un mot recherché.
:::

:::tip
La ligne de pagination prend en charge les espaces réservés `{PREV:Back}`, `{NEXT:Next}`, `#` pour la page courante, `##` pour le nombre total de pages, `{NAVI:123}` pour les liens de page numérotés et `{NAVI:1-3}` pour les plages de résultats, par exemple `{PREV:Back} page #/##`.
:::

:::warning
Les articles marqués **Pas de recherche** et les niveaux de structure marqués **Pas de recherche** ne sont jamais trouvés.
:::

## Voir aussi {/* #see-also */}
- [Sitemap](21-sitemap.md)
- [Actualités](19-news.md)
- [Article teaser/lien](17-teaser-link-article.md)
