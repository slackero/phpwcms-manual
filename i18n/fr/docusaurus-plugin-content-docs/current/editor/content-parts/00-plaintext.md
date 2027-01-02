---
title: "Texte brut"
description: "Saisir du texte non formaté et le rendre avec le formatage texte brut, Markdown ou Textile."
sidebar_position: 0
---

# Texte brut

Utilisez la partie de contenu **Texte brut** pour ajouter un bloc de texte sans éditeur de texte enrichi. Vous saisissez du texte brut et phpwcms le convertit en HTML formaté selon l'option **Format multimédia** lorsque la page est affichée.

![Le formulaire de la partie de contenu Plain text avec l'option Format et la zone de texte](/img/manual/fr/plaintext/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Sélectionnez un modèle de partie de contenu dans la liste, ou laissez-le vide pour utiliser le modèle par défaut. |
| Format | Sélectionnez le mode de conversion du texte pour la sortie : **Texte brut**, **MarkDown** ou **Textile**. |
| Plain text | Saisissez le texte. L'éditeur utilise une saisie de style code dont la coloration suit le format sélectionné. |

## Exemples de formatage {/* #formatting-examples */}
Avec **Texte brut** comme format, un simple saut de ligne devient un saut de ligne sur la page, et une ligne vide commence un nouveau paragraphe. Le HTML est échappé et n'est pas interprété. Le BBCode de base est reconnu : `[b]`, `[i]`, `[u]`, `[s]`, `[strong]`, `[em]`, `[p]`, `[br]` et `[nowrap]`.

```text
This is the first paragraph.

This is the second paragraph with [b]bold text[/b].
```

Avec **MarkDown**, vous utilisez la syntaxe Markdown telle que les titres, les listes et l'emphase. Avec **Textile**, vous utilisez la syntaxe Textile.

## Remarques {/* #notes */}
:::note
Votre texte est stocké exactement tel que saisi. Les espaces en début et en fin ne sont pas supprimés.
:::

:::note
Le modèle affiche le titre et le sous-titre de la partie de contenu au-dessus du texte lorsqu'ils sont remplis. Vous ne pouvez pas les définir depuis la zone de texte.
:::

:::note
Si un format n'est pas disponible ou si la valeur stockée est invalide, la sortie revient à **Texte brut**.
:::

:::tip
La coloration de l'éditeur suit le format sélectionné, vous pouvez donc repérer les erreurs de syntaxe pendant la saisie.
:::

## Voir aussi {/* #see-also */}
- [HTML WYSIWYG](03-wysiwyg-html.md) pour du texte formaté avec des titres et un style en ligne
- [Texte avec image](01-text-with-image.md) pour du texte mêlé à une image
- [Code](04-code.md) pour du code source qui doit être affiché exactement tel que saisi
- [Formatage du texte](../../integrator/text-formatting/01-text-formatting.md)
