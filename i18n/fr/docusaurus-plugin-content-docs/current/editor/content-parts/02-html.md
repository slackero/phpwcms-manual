---
title: "HTML"
description: "Afficher un bloc HTML brut modifié dans un éditeur de code source."
sidebar_position: 2
---

# HTML

Utilisez la partie de contenu **HTML** pour placer votre propre balisage HTML sur une page. Vous modifiez le balisage dans un éditeur de code source, et le frontend l'affiche tel quel sans nettoyage, reformatage ni échappement.

![Le formulaire de la partie de contenu HTML avec l'éditeur de source Plain html](/img/manual/fr/html/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Template | Sélectionnez un modèle de partie de contenu dans la liste, ou laissez-le vide pour utiliser le modèle par défaut. |
| Plain html | Saisissez le balisage HTML. Le champ ouvre un éditeur de code avec coloration syntaxique HTML. |

## Exemple {/* #example */}
Saisissez directement le balisage dans le champ **HTML brut** :

```html
<div class="notice">
  <p>This block is written by hand.</p>
</div>
```

Le balisage est placé sur la page tel que saisi, sans nettoyage par l'éditeur.

## Remarques {/* #notes */}
:::note
Le balisage est stocké exactement tel que vous le saisissez. Les sauts de ligne, l'indentation et le balisage final sont préservés.
:::

:::note
Cette partie de contenu n'a pas d'éditeur de texte enrichi, aucun nettoyage par l'éditeur ne s'exécute donc à l'enregistrement.
:::

:::note
Les balises de balisage dans le texte sont affichées telles que saisies. Les balises de remplacement globales telles que `{SITE}` sont tout de même résolues par la passe de remplacement.
:::

:::note
Si un modèle est sélectionné, son titre et son sous-titre sont affichés autour du balisage lorsque le modèle les définit.
:::

:::note
L'éditeur applique une coloration syntaxique HTML pendant la saisie. La coloration est uniquement une aide à la saisie et ne modifie pas le balisage stocké.
:::

:::warning
La sortie n'est pas assainie. Ne saisissez que du balisage fiable et vérifiez la page après l'enregistrement.
:::

:::warning
Vérifiez la page après l'enregistrement, car des balises mal formées ou non équilibrées peuvent affecter la mise en page environnante.
:::

## Voir aussi {/* #see-also */}
- [HTML WYSIWYG](03-wysiwyg-html.md) pour modifier du texte formaté avec un éditeur de texte enrichi
- [Code](04-code.md) pour afficher du code comme du code plutôt que de l'interpréter
- [Texte brut](00-plaintext.md) pour du texte brut sans balisage
- [Balises de remplacement](../../integrator/replacement-tags/01-overview.md)
