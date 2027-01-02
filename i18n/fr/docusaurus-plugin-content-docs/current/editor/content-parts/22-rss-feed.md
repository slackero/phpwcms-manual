---
title: Flux RSS
description: Importer un flux RSS ou Atom externe et afficher ses éléments sur une page d'article.
sidebar_position: 22
---

# Flux RSS

Utilisez la partie de contenu **RSS feed** pour charger un flux RSS ou Atom externe et afficher le titre, la description et les éléments du flux. La partie de contenu reste vide lorsque le flux ne peut pas être lu.

![Formulaire de la partie de contenu RSS feed](/img/manual/fr/rss-feed/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Article center**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Add new content part**.
4. Remplissez le formulaire et cliquez sur **Save & close**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Mise en page pour les informations du flux et la liste d'éléments. **Default** utilise le modèle du jeu de modèles actif. |
| RSS url | Adresse web du flux à importer. Sans URL, la partie de contenu n'affiche rien. |
| Items | Nombre maximal d'éléments du flux à afficher. Laissez le champ vide pour afficher tous les éléments, ou définissez une valeur **Max.**. |
| Source Content-type | Jeu de caractères du flux, utilisé lorsque le flux n'en déclare pas. **Automatic** est la valeur par défaut. |
| Cache | Laissez **Off** décoché pour stocker le flux récupéré et le réutiliser. Cochez **Off** pour récupérer le flux à chaque requête. |
| Timeout | Durée pendant laquelle le flux en cache reste valide, de **Minute** à **Month**. La valeur par défaut est une heure. Choisir une valeur réactive la mise en cache. |

## Configurer le flux {/* #configure-the-feed */}
1. Choisissez le **Template** pour les informations du flux et la liste d'éléments. Laissez **Default** pour utiliser le modèle du jeu de modèles actif.
2. Saisissez l'**RSS url** du flux, par exemple `https://example.com/feed.xml`.
3. Facultatif : saisissez le nombre maximal d'**Items**. Laissez le champ vide pour afficher tous les éléments.
4. Facultatif : choisissez le jeu de caractères **Source Content-type** lorsque le flux n'en déclare pas. Laissez **Automatic** en cas de doute.
5. Laissez la case **Cache** décochée pour réutiliser les éléments récupérés. Saisissez un **Timeout** pour le cache, ou cochez **Off** pour récupérer le flux à chaque requête.
6. Cliquez sur **Save & close**.

## Remarques {/* #notes */}
:::note
Le flux est récupéré depuis le serveur distant lors de l'affichage de la page, sauf si une copie en cache est encore valide.
:::

:::note
Les balises HTML des titres, descriptions et contenus d'éléments du flux sont supprimées avant la sortie. Le texte du flux s'affiche en texte brut.
:::

:::note
Choisir un délai de cache décoche automatiquement la case **Off** ; vous n'avez pas besoin de modifier les deux champs.
:::

:::note
Les logos du flux et les vignettes des éléments ne s'affichent que lorsque le flux fournit des images aux formats JPG, JPEG, PNG ou GIF.
:::

:::note
La partie de contenu affiche les éléments dans l'ordre où le flux les fournit. Elle ne trie, ne filtre ni ne stocke les éléments.
:::

:::note
Les dates des éléments s'affichent dans la langue du site lorsque le modèle les affiche.
:::

:::note
Le texte du flux est converti dans le jeu de caractères du site avant la sortie.
:::

:::note
La partie de contenu affiche le titre, la description et une image du flux en haut lorsque le modèle les contient.
:::

:::warning
Un flux injoignable ou impossible à analyser n'affiche rien sur la page. Vérifiez l'**RSS url** dans un navigateur lorsque la partie de contenu reste vide.
:::

## Voir aussi {/* #see-also */}
- [Actualités](19-news.md) pour les enregistrements que vous rédigez dans le backend
- [Flux vers article](../../administrator/modules/01-feedimport.md)
- [Recherche](20-search.md)
