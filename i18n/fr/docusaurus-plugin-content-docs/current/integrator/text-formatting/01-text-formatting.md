---
title: Formatage du texte
description: Formatez le texte avec le texte brut, MarkDown, Textile, BBCode, les modes de rendu des champs personnalisés, les blocs de langue et les jetons de traduction.
sidebar_position: 1
---

# Formatage du texte

phpwcms formate le texte avec les règles de texte brut, MarkDown ou Textile. Le texte brut prend en charge les balises BBCode de base. Les champs personnalisés choisissent leur propre mode de rendu, et l'analyse de langue gère le texte multilingue.

![Éditeur de la partie de contenu Plain text dans le backend phpwcms](/img/manual/fr/text-formatting/01-plaintext-editor.webp)

## Partie de contenu Texte brut {/* #plain-text-content-part */}

1. Ajoutez une partie de contenu **Texte brut** à un article.
2. Sélectionnez un modèle de partie de contenu, ou laissez-le vide pour utiliser la valeur par défaut du jeu.
3. Sélectionnez l'une des options de format : **Texte brut**, **MarkDown** ou **Textile**.
4. Saisissez le texte dans l'éditeur.
5. Enregistrez la partie de contenu.

Le mode de syntaxe de l'éditeur suit le format sélectionné : texte brut, Markdown ou Textile.

| Format | Résultat |
| --- | --- |
| **Texte brut** | Échappe le HTML, convertit les sauts de ligne simples en `<br />`, forme des paragraphes à partir des lignes vides et rend le BBCode de base |
| **MarkDown** | Convertit le balisage Markdown en HTML |
| **Textile** | Convertit le balisage Textile en HTML |

La partie de contenu **Liste à bulles** imbriquée (CP 100) formate aussi ses entrées comme du texte brut. La partie de contenu **Liste à bulles** plane pilotée par modèle (CP 4, aussi libellée List) applique son modèle sélectionné et n'échappe ses entrées que pour HTML ; elle ne rend pas le BBCode.

## BBCode de base en texte brut {/* #basic-bbcode-in-plain-text */}

Le texte brut et les entrées de la **Liste à bulles** imbriquée (CP 100) rendent ces balises BBCode :

| Balise | Résultat |
| --- | --- |
| `[b]…[/b]` | Texte en gras |
| `[strong]…[/strong]` | Texte fort |
| `[i]…[/i]` | Texte en italique |
| `[em]…[/em]` | Emphase |
| `[u]…[/u]` | Texte souligné |
| `[s]…[/s]` | Texte barré |
| `[p]…[/p]` | Paragraphe |
| `[br]` | Saut de ligne |
| `[nowrap]` | Empêche le retour à la ligne |

Exemple :

```text
This is [b]bold[/b] and this is [i]italic[/i].

A second paragraph with a [u]link[/u].
```

Les balises BBCode fonctionnent sans MarkDown ni Textile. En mode MarkDown ou Textile, le formateur sélectionné gère la sortie.

## Listes imbriquées {/* #nested-lists */}

La partie de contenu **Liste à bulles** construit une liste imbriquée à partir de texte brut. Sélectionnez le type de liste `<ul>`, `<ol>` ou `<dl>`, puis saisissez une entrée par ligne. Les tildes initiaux définissent la profondeur d'imbrication.

```text
~ First level entry
~~ Second level entry
~~ Another second level entry
~ Second first level entry
```

| Type de liste | Résultat |
| --- | --- |
| **Unordered list** | `<ul>` avec un `<li>` par ligne |
| **Numbered list** | `<ol>` avec un `<li>` par ligne |
| **Definition list** | `<dl>` avec une barre verticale séparant le terme et la description |

Les entrées acceptent les balises BBCode de base. Dans une liste de définitions, écrivez `Term|Description` sur une ligne.

## Partie de contenu HTML WYSIWYG {/* #wysiwyg-html-content-part */}

La partie de contenu **WYSIWYG html** modifie du texte enrichi dans l'éditeur configuré et stocke le HTML résultant tel que saisi. Le modèle sélectionné contrôle le balisage autour du texte et peut ajouter des champs personnalisés. Les champs personnalisés sont définis dans la configuration du modèle et liés à un modèle de partie de contenu.

## Modes de rendu des champs personnalisés {/* #custom-field-render-modes */}

Les champs personnalisés des parties de contenu HTML WYSIWYG, Onglets, Images `<div>`, Images spéciales et Custom CP acceptent un mode de rendu. Le mode de rendu décide comment la valeur stockée apparaît dans le frontend.

| Mode de rendu | Sortie |
| --- | --- |
| `html` | Balisage stocké tel quel |
| `markdown` | Valeur stockée convertie depuis Markdown |
| `plain` | Valeur stockée échappée en texte brut avec conversion des sauts de ligne |
| `wysiwyg` | Modifiée dans un éditeur de texte enrichi du backend et sortie telle que stockée |

HTML WYSIWYG, Images `<div>` et Images spéciales prennent en charge `html`, `markdown`, `plain` et `wysiwyg`. Onglets prend en charge `html`, `markdown` et `plain`, sans `wysiwyg`. Custom CP prend en charge `markdown`, `plain`, `html` et `wysiwyg`.

Une définition de champ définit le mode de rendu, par exemple sur un champ textarea. Les champs sans mode de rendu sortent leur valeur échappée pour HTML avec conversion des sauts de ligne. Les champs option et select affichent la valeur/clé sélectionnée et remplissent les blocs conditionnels propres à l'option.

| Type de champ | Comportement |
| --- | --- |
| Boolean | Bascule le bloc conditionnel |
| Integer, float | Affiche le nombre |
| Textarea | Utilise le mode de rendu |
| Option, select | Affiche la valeur/clé sélectionnée et remplit le bloc de l'option sélectionnée |

## Champs de texte Custom CP {/* #custom-cp-text-fields */}

La partie de contenu **Custom CP** rend les valeurs des champs via un fichier de modèle. Les champs textarea respectent les modes de rendu `markdown`, `plain`, `html` et `wysiwyg`. Les autres types de champ sortent leur valeur assainie :

| Type de champ | Sortie |
| --- | --- |
| Text | Texte échappé pour HTML |
| Color, date, URL | Texte échappé pour HTML |
| WYSIWYG ou textarea HTML | Balisage tel que stocké |
| File, image | Lien de téléchargement ou URL d'image en cache |

Utilisez un champ textarea avec un mode de rendu lorsque les éditeurs doivent rédiger du texte formaté dans une partie de contenu structurée.

## Analyse de langue du backend {/* #backend-language-parsing */}

Le paramètre `be_lang_parse` de **Système** → **Configuration**, groupe **Langue et jeu de caractères**, sélectionne la façon dont les blocs de langue du backend sont analysés :

| Valeur | Signification |
| --- | --- |
| `false` | L'analyse des blocs de langue du backend est désactivée ; c'est la valeur par défaut |
| `BBCode` | Analyse des blocs de langue du backend avec balisage de langue de style BBCode |
| `BraceCode` | Analyse des blocs de langue du backend avec balisage de langue de style accolades |

Dans le code actuel de phpwcms 2.x, le paramètre est stocké et affiché dans **Configuration**, mais aucun moteur de rendu de texte du backend ne le lit ; la valeur par défaut `false` maintient l'analyse des blocs de langue du backend désactivée. Laissez-le à `false` sauf si vous exécutez du code qui lit le paramètre.

## Voir aussi {/* #see-also */}

- [Partie de contenu Texte brut](../../editor/content-parts/00-plaintext.md)
- [Partie de contenu HTML WYSIWYG](../../editor/content-parts/03-wysiwyg-html.md)
- [Partie de contenu Liste](../../editor/content-parts/05-list.md)
- [Fonctions et balises diverses](../replacement-tags/11-functions-misc.md)
