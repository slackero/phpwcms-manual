---
title: "Liste de liens"
description: "Rendre une entrée par ligne comme une liste de liens pilotée par un modèle avec cibles et titres."
sidebar_position: 8
---

# Liste de liens

Utilisez la partie de contenu **Liste de liens** pour ajouter une liste de liens. Vous saisissez une entrée par ligne en texte brut, avec un nom, une URL et un titre d'infobulle facultatif ; le modèle choisi définît le rendu de chaque lien.

![Le formulaire de la partie de contenu Link list avec la zone de texte Link list](/img/manual/fr/linklist/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Sélectionnez un modèle de partie de contenu dans la liste, ou laissez-le vide pour utiliser le modèle par défaut. |
| Link list | Saisissez une entrée par ligne sous la forme `name \| link \| title`. Le titre est facultatif. |

## Syntaxe des lignes {/* #line-syntax */}
Séparez les champs par une barre verticale `|`. Le troisième champ, le titre, est facultatif.

```text
phpwcms home | https://www.phpwcms.org/ | The phpwcms website
Support forum | https://forum.phpwcms.org/ | EN and DE boards
https://www.phpwcms.org/
```

- Une ligne avec un nom, un lien et un titre affiche le nom comme texte du lien et le titre comme infobulle.
- Une ligne avec uniquement une URL utilise l'URL à la fois comme cible et comme texte du lien.
- Pour ajouter une cible de cadre, écrivez-la comme deuxième mot du champ lien, par exemple `https://example.org/ _blank`.

## Remarques {/* #notes */}
:::note
Si le titre est vide, le lien n'a pas d'infobulle.
:::

:::note
Les espaces multiples dans une ligne sont réduits à un seul avant l'enregistrement.
:::

:::note
La cible de cadre est prise dans le deuxième mot séparé par un espace du champ lien.
:::

:::note
Le modèle contrôle le conteneur de la liste et le balisage de chaque entrée. Les modèles fournis rendent une liste non ordonnée de liens.
:::

:::note
Le titre et le sous-titre de la partie de contenu apparaissent au-dessus de la liste lorsque le modèle les affiche.
:::

:::warning
Sans entrées, le bloc de liste n'est pas affiché du tout.
:::

## Voir aussi {/* #see-also */}
- [Lien et e-mail](07-link-email.md) pour un lien direct ou une adresse e-mail
- [Liste de fichiers](16-filelist.md) pour une liste de téléchargements
- [Article teaser/lien](17-teaser-link-article.md)
