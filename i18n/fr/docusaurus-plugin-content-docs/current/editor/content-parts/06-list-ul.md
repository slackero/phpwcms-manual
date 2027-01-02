---
title: "Liste (liste HTML)"
description: "Construire des listes ul, ol ou dl imbriquées à partir de marqueurs d'indentation en tilde dans du texte brut."
sidebar_position: 6
---

# Liste (liste HTML)

Utilisez la partie de contenu **Liste** pour construire une liste imbriquée à partir de texte brut. Vous saisissez une entrée par ligne et des tildes placés en début de ligne marquent la profondeur d'imbrication ; vous choisissez aussi si la liste est non ordonnée, numérotée ou une liste de définitions.

![Le formulaire de la partie de contenu List (HTML list) avec les options de type de liste et la zone de texte](/img/manual/fr/list-ul/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| List type | Sélectionnez l'élément de sortie : une liste non ordonnée, une liste numérotée ou une liste de définitions. |
| List | Saisissez une entrée par ligne. Utilisez un tilde pour le premier niveau, deux tildes pour le deuxième niveau, et ainsi de suite. Pour une liste de définitions, séparez le terme et la description par une barre verticale. |

## Exemple {/* #example */}
Saisissez la liste dans le champ **Liste à bulles** :

```text
~ First level entry
~~ Second level entry
~~ Another second level entry
~ Another first level entry
```

Les deux tildes en début de ligne produisent une sous-liste en retrait.

Pour une liste de définitions, écrivez chaque entrée comme un terme et une description :

```text
~ Term | Description of the term
~ Another term | Description of this term
```

## Remarques {/* #notes */}
:::note
La première ligne commence par un tilde. Chaque tilde supplémentaire ajoute un niveau d'imbrication.
:::

:::note
L'indication du formulaire indique : `~ = 1st level, ~~ = 2nd level, etc.`
:::

:::note
Si une ligne n'a pas de tilde en début, phpwcms en ajoute un automatiquement.
:::

:::note
Le champ **Liste à bulles** accepte le BBCode de base tel que `[b]`, `[i]`, `[u]`, `[s]`, `[strong]`, `[em]` et `[nowrap]`, et conserve les sauts de ligne simples.
:::

:::note
Pour une liste de définitions, une ligne sans barre verticale affiche uniquement le terme.
:::

:::note
Le balisage de sortie est fixe, et cette partie de contenu n'a pas de sélection de modèle.
:::

:::warning
Sans aucun tilde dans le texte, le contenu est affiché comme du texte brut échappé au lieu d'une liste.
:::

## Voir aussi {/* #see-also */}
- [Liste](05-list.md) pour une liste à puces plane avec un balisage d'élément défini par le modèle
- [Liste de liens](08-linklist.md) pour une liste de liens
- [Texte brut](00-plaintext.md)
