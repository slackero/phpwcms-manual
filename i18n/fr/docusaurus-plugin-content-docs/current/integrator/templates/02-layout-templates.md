---
title: Mise en page
description: Créez et modifiez des mises en page qui contrôlent l'assemblage des blocs header, main, left, right et footer dans le frontend.
sidebar_position: 2
---

# Mise en page

Une mise en page contrôle la façon dont le frontend assemble les blocs d'une page. Elle stocke le mode de rendu, le style de colonnes et la largeur, la couleur, l'arrière-plan et la classe de chaque bloc.

![Liste des mises en page dans le backend phpwcms](/img/manual/fr/layout-templates/01-page-layout.webp)

## Ouvrir la liste des mises en page {/* #open-the-page-layout-list */}

1. Dans le backend, ouvrez **Design** → **Page layout**.
2. La liste affiche les mises en page existantes. Une installation standard fournit **Default Pagelayout (Default)**.
3. Cliquez sur **Create new pagelayout** pour ajouter une mise en page, ou sur un nom de mise en page pour la modifier.

## Créer une mise en page {/* #create-a-page-layout */}

1. Cliquez sur **Create new pagelayout**.
2. Saisissez un **Layout name**.
3. Sélectionnez le mode **Rendering** : **Table**, **CSS div** ou **Custom**.
4. Sélectionnez le style de colonnes pour le rendu table ou div.
5. Sélectionnez l'indicateur par défaut lorsque cette mise en page doit être utilisée pour les modèles de mise en page sans mise en page. Une seule mise en page porte l'indicateur par défaut.
6. Définissez des blocs personnalisés dans le champ **Custom** lorsque vous avez besoin de noms de bloc au-delà des blocs prédéfinis.
7. Remplissez les dimensions, couleurs, arrière-plans et classes des blocs que vous utilisez.
8. Cliquez sur **Save page layout**.

## Modes de rendu {/* #rendering-modes */}

| Mode | Comportement |
| --- | --- |
| **Table** | Enveloppe header, left, content, right et footer dans une structure de tableau classique |
| **CSS div** | Enveloppe les mêmes blocs dans une structure de colonnes à base de div |
| **Custom** | Utilise les textes de bloc du modèle de mise en page tels quels ; le modèle de mise en page contrôle le balisage |

Les modes table et div ajoutent les champs de page classiques : alignement, marges, arrière-plan, couleurs de texte et de lien, style de colonnes et dimensions des blocs. Le mode custom masque ces champs.

## Blocs {/* #blocks */}

Toutes les mises en page proposent les blocs fixes header, main, left, right, footer, plus top space, left space, right space et bottom space pour les modes de rendu classiques.

| Champ de bloc | Rôle |
| --- | --- |
| **Width** / **Height** | Dimension du bloc en pixels ou en pourcentage |
| **Color** | Couleur d'arrière-plan du bloc |
| **Background** | Image d'arrière-plan du bloc |
| **Class** | Classe CSS appliquée au conteneur du bloc |
| **Header** | Bloc header |
| **Footer** | Bloc footer |
| **Main** | Bloc de contenu principal |
| **Left** / **Right** | Blocs latéraux |
| **Left space** / **Right space** | Blocs d'espacement dans les modes de rendu classiques |
| **Top space** / **Bottom space** | Blocs d'espacement haut et bas dans les modes de rendu classiques |

Les styles de colonnes classiques sont **3 Column layout**, **2 Column layout (main column right, nav column left)**, **2 Column layout (main column left, nav column right)** et **1 Column layout**.

## Blocs personnalisés {/* #custom-blocks */}

Saisissez des noms de bloc séparés par des virgules dans le champ **Custom** pour créer des blocs supplémentaires pour les parties de contenu.

- Les noms de bloc sont mis en majuscules et les espaces sont normalisés.
- Chaque nom est limité à 20 caractères.
- Les noms réservés `CONTENT`, `LEFT`, `RIGHT`, `HEADER`, `FOOTER`, `CPSET` et `SYSTEM` sont refusés.

Une partie de contenu affectée à un bloc personnalisé est rendue à la balise correspondante telle que `{SIDEBAR}`.

## Paramètres du titre de page {/* #page-title-settings */}

| Champ | Rôle |
| --- | --- |
| **Page title** | Titre de base utilisé lorsqu'aucun titre de niveau ou d'article ne le remplace |
| **Add to title** | Ordre du titre de page, du nom de niveau et du nom d'article dans le titre composé |
| **Break** | Séparateur entre les parties du titre, par défaut espace, barre verticale, espace |

Le titre est composé automatiquement. Il n'existe pas de balise de mise en page `{TITLE}`.

## Balises de modèle de mise en page dans les mises en page {/* #layout-template-tags-in-page-layouts */}

Les textes de bloc du modèle de mise en page utilisent des balises de mise en page. Les principales sont :

| Balise | Contenu |
| --- | --- |
| `{HEADER}` | Parties de contenu affectées au bloc header |
| `{LEFT}` | Parties de contenu affectées au bloc left |
| `{CONTENT}` | Pile d'articles rendue |
| `{RIGHT}` | Parties de contenu affectées au bloc right |
| `{FOOTER}` | Parties de contenu affectées au bloc footer |
| `{<CUSTOMBLOCK>}` | Parties de contenu affectées à un bloc personnalisé |

Chaque bloc prend aussi en charge les sections conditionnelles `[BLOCK]…[/BLOCK]` et `[BLOCK_ELSE]…[/BLOCK_ELSE]`.

Des balises telles que `{CONTENT_LEFT}` ou `{CONTENT_TOP}` n'existent pas. Utilisez plutôt les noms de bloc simples. La référence complète des balises se trouve sur la page [Balises de mise en page](../layout-tags/01-layout-tags.md).

## Exemple de texte de bloc {/* #example-block-text */}

```html
<header class="site-header">{HEADER}</header>
<div class="row">
  <aside class="col-3">{LEFT}</aside>
  <main class="col-9">{CONTENT}</main>
  <aside class="col-3">{RIGHT}</aside>
</div>
<footer class="site-footer">{FOOTER}</footer>
```

## Affecter une mise en page {/* #assign-a-page-layout */}

1. Ouvrez **Design** → **Templates**.
2. Modifiez le modèle de mise en page qui doit utiliser la mise en page.
3. Sélectionnez la mise en page dans le champ **Layout**.
4. Enregistrez le modèle.

Un modèle de mise en page stocke une seule mise en page. Plusieurs modèles de mise en page peuvent partager la même mise en page.

## Voir aussi {/* #see-also */}

- [Système de modèles](01-template-system.md)
- [Jeux de modèles](03-template-sets.md)
- [Éditeur de modèles](../template-editor/01-template-editor.md)
- [Balises de mise en page](../layout-tags/01-layout-tags.md)
