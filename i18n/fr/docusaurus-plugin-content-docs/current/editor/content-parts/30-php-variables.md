---
title: Variables PHP
description: Définir des valeurs personnalisées pour un article que les scripts du site et les balises de remplacement peuvent lire.
sidebar_position: 30
---

# Variables PHP

Utilisez la partie de contenu **Variables PHP** pour stocker des valeurs personnalisées pour la page. Elle n'affiche rien sur la page ; les scripts du site et les balises de remplacement lisent les valeurs, ce qui permet de définir des options pour chaque article sans modifier le code.

![Bloc PHP variables dans l'éditeur d'article](/img/manual/fr/php-variables/01-editor.webp)

## Ajouter cette partie de contenu {/* #add-this-content-part */}
1. Ouvrez **Articles** dans le menu principal et choisissez **Centre d’articles**.
2. Développez le niveau et cliquez sur le bouton crayon de la ligne de l'article.
3. Choisissez le type de contenu dans la liste déroulante et cliquez sur **Ajouter un nouvel élément de contenu**.
4. Remplissez le formulaire et cliquez sur **Enregistrer & fermer**.

## Champs {/* #fields */}
| Champ | Rôle |
| --- | --- |
| Variables | Valeurs personnalisées au format `key = value`, une paire par ligne. Placez les valeurs texte entre guillemets. Les nombres et les valeurs `true` ou `false` sont acceptés. |

Exemple :

```text
accent_color = "#0055aa"
show_banner = true
map_key = "abc123"
```

### Écrire les valeurs {/* #writing-values */}
- Placez chaque paire `key = value` sur sa propre ligne.
- Placez les valeurs texte entre guillemets doubles, en particulier le texte avec des espaces ou de la ponctuation.
- Écrivez les nombres sans guillemets et les interrupteurs sous la forme `true` ou `false`.
- Omettez une clé lorsque l'article ne doit pas fournir de valeur pour elle.

## Remarques {/* #notes */}
:::note
La partie de contenu n'a aucune sortie frontend. Elle fusionne ses valeurs dans le tableau global des valeurs personnalisées de la page courante.
:::

:::note
Un champ vide n'ajoute aucune valeur.
:::

:::note
Les noms de clés dépendent de la configuration du site.
:::

:::note
Réutilisez les noms de clés d'autres articles qui fonctionnent avec le même script du site.
:::

:::note
La partie de contenu n'ajoute elle-même aucun titre ni contenu visible. Les paramètres communs **Space before** et **Space after** s'appliquent toujours.
:::

:::note
Si vous supprimez la partie de contenu, les valeurs ne sont plus fournies pour la page.
:::

:::note
Les valeurs peuvent être lues par les scripts du site et les balises de remplacement. Les modifications du comportement des scripts se font en dehors de l'éditeur d'article.
:::

:::tip
Demandez à l'intégrateur du site quelles clés sont disponibles.
:::

:::warning
Si deux parties de contenu de la même page utilisent la même clé, la partie de contenu qui apparaît plus loin sur la page l'emporte.
:::

:::warning
Les valeurs sont disponibles pour toute la page, pas seulement pour l'article où se trouve cette partie de contenu.
:::

## Voir aussi {/* #see-also */}
- [Balises de remplacement](../../integrator/replacement-tags/01-overview.md)
- [Scripts frontend](../../integrator/frontend-scripts/01-frontend-scripts.md)
- [Alias de partie de contenu](29-contentpart-alias.md)
