---
title: "Liste"
description: "Transformer une entrée par ligne en une liste à puces simple sans liens, pilotée par un modèle."
sidebar_position: 5
---

# Liste

Utilisez la partie de contenu **List** pour ajouter une liste à puces plane. Vous saisissez une entrée par ligne et phpwcms rend chaque ligne comme un élément de liste via le modèle choisi ; la liste n'a ni niveaux d'imbrication ni liens.

![Le formulaire de la partie de contenu List avec la zone de texte List](/img/manual/fr/list/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Article center**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Add new content part**.
4. Remplissez le formulaire et cliquez sur **Save & close**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Sélectionnez un modèle de partie de contenu dans la liste, ou laissez-le vide pour utiliser le modèle par défaut. |
| List (table) | Saisissez une entrée de liste par ligne. |

## Exemple {/* #example */}
Saisissez une entrée par ligne dans le champ **List (table)** :

```text
First entry
Second entry
Third entry
```

Chaque ligne devient un élément à puce.

## Remarques {/* #notes */}
:::note
Les lignes vides sont ignorées, et chaque ligne est débarrassée des espaces qui l'entourent avant affichage. Une ligne contenant uniquement des espaces est traitée comme vide et ignorée.
:::

:::note
Les entrées sont stockées et affichées comme du texte échappé pour HTML. Le balisage HTML et les balises de remplacement dans une entrée sont affichés littéralement, sans être traités.
:::

:::note
Le modèle contrôle le conteneur de la liste et le balisage de chaque élément. Les modèles fournis enveloppent les entrées dans une liste non ordonnée.
:::

:::note
Le backend libelle cette partie de contenu et **List (HTML list)** sous le nom **List**. Vérifiez les champs du formulaire pour les distinguer.
:::

:::note
Le titre et le sous-titre de la partie de contenu apparaissent au-dessus de la liste lorsque le modèle les affiche.
:::

:::note
L'ordre des lignes dans le champ est l'ordre des éléments dans la liste.
:::

:::warning
Sans entrées, le bloc de liste n'est pas affiché du tout.
:::

:::tip
Vérifiez la liste sur la page après l'enregistrement, car le modèle contrôle le balisage final.
:::

## Voir aussi {/* #see-also */}
- [Liste (liste HTML)](06-list-ul.md) pour les listes imbriquées, les listes numérotées ou les listes de définitions
- [Liste de liens](08-linklist.md) pour une liste de liens
- [Texte brut](00-plaintext.md)
